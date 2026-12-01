export const id = 645;
export const ids = [645];
export const modules = {
  55221: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => yF
    });
    var HF = pF(39429),
      oF = pF(39410),
      vF = pF(43248),
      WF = pF(42950),
      tF = pF(42745),
      KF = pF(41093),
      zF = pF(42934),
      CF = pF(42961),
      qF = pF(39420),
      gF = pF(42701),
      iF = pF(42920),
      lF = pF(42995);
    class sF {
      get renderList() {
        return this._renderList
      }
      set renderList(FF) {
        this._renderList !== FF && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), FF && (this._unObserveRenderList = (0, qF.j)(FF, this._renderListHasChanged)), this._renderList = FF)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(FF) {
        FF !== this._disableImageProcessing && (this._disableImageProcessing = FF, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(FF) {
        this._disableDepthPrePass = FF, this._renderingManager.disableDepthPrePass = FF
      }
      get name() {
        return this._name
      }
      set name(FF) {
        if (this._name !== FF) {
          if (this._name = FF, this._sceneUBOs)
            for (let FF = 0; FF < this._sceneUBOs.length; ++FF) this._sceneUBOs[FF].name = `Scene ubo #${FF} for ${this.name}`;
          if (this._scene)
            for (let FF = 0; FF < this._renderPassIds.length; ++FF) {
              const jF = this._renderPassIds[FF];
              this._engine._renderPassNames[jF] = `${this._name}#${FF}`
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
      setMaterialForRendering(FF, jF) {
        let pF;
        pF = Array.isArray(FF) ? FF : [FF];
        for (let HF = 0; HF < pF.length; ++HF)
          for (let FF = 0; FF < this.options.numPasses; ++FF) {
            let oF = pF[HF];
            pF[HF].uE && (oF = pF[HF].AKF), oF.setMaterialForRenderPass(this._renderPassIds[FF], void 0 !== jF ? Array.isArray(jF) ? jF[FF] : jF : void 0)
          }
      }
      _freezeActiveMeshes(FF) {
        this._freezeActiveMeshesCancel = (0, gF.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, FF)
            for (let FF = 0; FF < this._activeMeshes.length; FF++) this._activeMeshes.data[FF]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((FF, jF) => {
          this._freezeActiveMeshesCancel = null, jF ? (KF.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), FF && KF.e.Error(FF)) : (KF.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), FF && (KF.e.Error(FF), FF.stack && KF.e.Error(FF.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let FF = 0; FF < this._activeMeshes.length; FF++) this._activeMeshes.data[FF]._unFreeze();
        this._isFrozen = !1
      }
      constructor(FF, jF, pF) {
        this._unObserveRenderList = null, this._renderListHasChanged = (FF, jF) => {
          const pF = this._renderList ? this._renderList.length : 0;
          if (0 === jF && pF > 0 || 0 === pF)
            for (const HF of this._scene.meshes) HF._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new HF.d, this.onAfterRenderObservable = new HF.d, this.onBeforeRenderingManagerRenderObservable = new HF.d, this.onAfterRenderingManagerRenderObservable = new HF.d, this.onInitRenderingObservable = new HF.d, this.onFinishRenderingObservable = new HF.d, this.onFastPathRenderObservable = new HF.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new iF.e(256), this._activeBoundingBoxes = new iF.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = FF, this._scene = jF, this._engine = this._scene.Gl(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...pF
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new CF.b(jF), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const FF of this._scene.lights) FF.getTypeID() === lF.e.LIGHTTYPEID_CLUSTERED_CONTAINER && FF.isSupported && FF._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let FF = 0; FF < this.options.numPasses; ++FF) this._engine.releaseRenderPassId(this._renderPassIds[FF]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let FF = 0; FF < this.options.numPasses; ++FF) this._renderPassIds[FF] = this._engine.createRenderPassId(`${this.name}#${FF}`)
      }
      _createSceneUBO(FF, jF) {
        const pF = this._scene.Gl(),
          HF = new zF.c(pF, void 0, jF, FF, void 0, !1);
        return HF.addUniform("viewProjection", 16), jF && HF.addUniform("viewProjectionR", 16), HF.addUniform("view", 16), HF.addUniform("projection", 16), HF.addUniform("vEyePosition", 4), HF.addUniform("inverseProjection", 16), HF
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const FF = this._engine._currentRenderTarget,
          jF = !(!FF || !FF.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const FF = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${FF} for ${this.name}`, jF)), this._sceneUBOIsMultiview.push(jF)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== jF && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, jF), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = jF);
        const pF = this._sceneUBOs[this._currentSceneUBOIndex++];
        return pF.unbindEffect(), pF
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(FF) {
        this._refreshRate = FF, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(FF, jF) {
        this.prepareRenderList(), this.initRender(FF, jF);
        const pF = this._checkReadiness();
        return this.finishRender(), pF
      }
      prepareRenderList() {
        const FF = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let jF = 0; jF < this._waitingRenderList.length; jF++) {
              const pF = this._waitingRenderList[jF],
                HF = FF.getMeshById(pF);
              HF && this.renderList.push(HF)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const FF = this._scene.meshes;
          for (let jF = 0; jF < FF.length; jF++) {
            const pF = FF[jF];
            this.renderListPredicate(pF) && this.renderList.push(pF)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(FF, jF) {
        const pF = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), pF && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(pF.getViewMatrix(), pF.getProjectionMatrix(!0)), this._scene._activeCamera = pF, this._engine.setViewport(pF.rigParent ? pF.rigParent.viewport : pF.viewport, FF, jF)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const FF = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (FF.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), FF._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== FF.activeCamera && FF.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), FF.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[FF], this.onBeforeRenderObservable.notifyObservers(FF);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(FF);
        else {
          const jF = this._prepareRenderingManager(FF),
            pF = this._scene.getOutlineRenderer?.(),
            HF = pF?.enabled;
          pF && (pF.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(FF), this._renderingManager.render(this.customRenderFunction, jF, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(FF), pF && (pF.enabled = HF)
        }
        jF || this.onAfterRenderObservable.notifyObservers(FF), this._engine.currentRenderPassId = pF
      }
      _checkReadiness() {
        const FF = this._scene,
          jF = this._engine.currentRenderPassId;
        let pF = !0;
        FF.getViewMatrix() || FF.updateTransformMatrix();
        const HF = this.options.numPasses;
        for (let oF = 0; oF < HF && pF; oF++) {
          const jF = this.renderList ? this.renderList : FF.frameGraph ? FF.meshes : FF.getActiveMeshes().data,
            vF = this.renderList || FF.frameGraph ? jF.length : FF.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[oF], this.onBeforeRenderObservable.notifyObservers(oF);
          let WF = null,
            tF = vF;
          this.getCustomRenderList && (WF = this.getCustomRenderList(oF, jF, vF), WF && (tF = WF.length)), WF || (WF = jF), this.options.doNotChangeAspectRatio || FF.updateTransformMatrix(!0);
          for (let FF = 0; FF < tF && pF; ++FF) {
            const jF = WF[FF];
            if (!jF.isEnabled() || jF.isBlocked || !jF.isVisible || !jF.hY) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(jF, this.refreshRate, !0)) {
                pF = !1;
                continue
              }
            } else if (!jF.isReady(!0)) {
              pF = !1;
              continue
            }
            let HF = jF._edgesRenderer,
              oF = jF.hasThinInstances;
            if (jF.uE) {
              const FF = jF.AKF;
              FF.edgesShareWithInstances && FF._edgesRenderer?.isEnabled && (HF = FF._edgesRenderer, oF = !0)
            } else jF.BKF && jF.edgesShareWithInstances && (oF = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && HF?.isEnabled && (HF.isReady(oF) || (pF = !1))
          }
          if (this.renderParticles && FF.particlesEnabled) {
            const jF = this.particleSystemList || FF.bY;
            for (const FF of jF) FF.isReady() || (pF = !1)
          }
          if (this.renderSprites && FF.spritesEnabled) {
            const jF = this.spriteManagerList || FF.spriteManagers;
            if (jF)
              for (const HF of jF) FF.activeCamera && 0 === (HF.layerMask & FF.activeCamera.layerMask) || HF.isReady && !HF.isReady() && (pF = !1)
          }
          this.onAfterRenderObservable.notifyObservers(oF), HF > 1 && (FF.incrementRenderId(), FF.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = jF, pF
      }
      _prepareRenderingManager() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = this._scene;
        let HF, oF, vF = null;
        const WF = this.renderList ? this.renderList : pF.frameGraph ? pF.meshes : pF.getActiveMeshes().data,
          tF = this.renderList || pF.frameGraph ? WF.length : pF.getActiveMeshes().length;
        if (this.getCustomRenderList && (vF = this.getCustomRenderList(FF, WF, tF)), vF) HF = vF.length, oF = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !jF && !this._engine.isWebGPU) return WF;
          this._defaultRenderListPrepared = !0, vF = WF, HF = tF, oF = !this.renderList || this.forceLayerMaskCheck
        }
        const KF = pF.activeCamera,
          zF = this.cameraForLOD ?? KF,
          CF = pF.getBoundingBoxRenderer?.();
        if (pF._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && CF) {
            CF.reset();
            for (let FF = 0; FF < this._activeBoundingBoxes.length; FF++) {
              const jF = this._activeBoundingBoxes.data[FF];
              CF.renderList.push(jF)
            }
          }
          return vF
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), CF && CF.reset(), this.renderMeshes) {
          const FF = pF.getRenderId(),
            jF = pF.getFrameId();
          for (let WF = 0; WF < HF; WF++) {
            const HF = vF[WF];
            if (HF && !HF.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(HF, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!HF.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let vF, WF;
              if (zF) {
                const FF = HF._internalAbstractMeshDataInfo._currentLOD.get(zF);
                FF && FF[1] === jF ? vF = FF[0] : (vF = pF.customLODSelector ? pF.customLODSelector(HF, zF) : HF.getLOD(zF), FF ? (FF[0] = vF, FF[1] = jF) : HF._internalAbstractMeshDataInfo._currentLOD.set(zF, [vF, jF]))
              } else vF = HF;
              if (!vF) continue;
              if (vF !== HF && 0 !== vF.billboardMode && vF.computeWorldMatrix(), vF._preActivateForIntermediateRendering(FF), WF = !(!oF || !KF) && 0 === (HF.layerMask & KF.layerMask), HF.isEnabled() && HF.isVisible && HF.hY && !WF) {
                if (this._activeMeshes.push(HF), vF._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, vF !== HF && vF._activate(FF, !0), this.enableBoundingBoxRendering && CF && CF._preActiveMesh(HF), HF._activate(FF, !0) && HF.hY.length) {
                  HF.uE ? HF._internalAbstractMeshDataInfo._actAsRegularMesh && (vF = HF) : vF._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, vF._internalAbstractMeshDataInfo._isActiveIntermediate = !0, pF._prepareSkeleton(vF);
                  for (let FF = 0; FF < vF.hY.length; FF++) {
                    const jF = vF.hY[FF];
                    this.enableBoundingBoxRendering && CF && CF._evaluateSubMesh(HF, jF), this._renderingManager.dispatch(jF, vF)
                  }
                }
                HF._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && CF && jF)
          for (let qF = 0; qF < CF.renderList.length; qF++) {
            const FF = CF.renderList.data[qF];
            this._activeBoundingBoxes.push(FF)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const FF = this.particleSystemList || pF.bY;
          for (let jF = 0; jF < FF.length; jF++) {
            const pF = FF[jF],
              HF = pF.emitter;
            pF.isStarted() && HF && (!HF.position || HF.isEnabled()) && this._renderingManager.dispatchParticles(pF)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return vF
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(FF, jF, pF, HF)
      }
      setRenderingAutoClearDepthStencil(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(FF, jF, pF, HF), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const FF = new sF(this.name, this._scene, this.options);
        return this.renderList && (FF.renderList = this.renderList.slice(0)), FF
      }
      dispose() {
        const FF = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          jF = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let pF = 0; pF < jF; pF++) {
          const jF = FF[pF];
          jF && void 0 !== jF.getMaterialForRenderPass(this.renderPassId) && jF.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const pF of this._sceneUBOs) pF.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === sF.REFRESHRATE_RENDER_ONCE && (this.refreshRate = sF.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    sF.REFRESHRATE_RENDER_ONCE = 0, sF.REFRESHRATE_RENDER_ONEVERYFRAME = 1, sF.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var ZF = pF(42697);
    class yF extends vF.g {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(FF) {
        this._objectRenderer.renderListPredicate = FF
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(FF) {
        this._objectRenderer.renderList = FF
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(FF) {
        this._objectRenderer.particleSystemList = FF
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(FF) {
        this._objectRenderer.getCustomRenderList = FF
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(FF) {
        this._objectRenderer.renderParticles = FF
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(FF) {
        this._objectRenderer.renderSprites = FF
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(FF) {
        this._objectRenderer.enableBoundingBoxRendering = FF
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(FF) {
        this._objectRenderer.enableOutlineRendering = FF
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(FF) {
        this._objectRenderer.forceLayerMaskCheck = FF
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(FF) {
        this._objectRenderer.activeCamera = FF
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(FF) {
        this._objectRenderer.cameraForLOD = FF
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(FF) {
        this._objectRenderer.disableImageProcessing = FF
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(FF) {
        this._objectRenderer.customIsReadyFunction = FF
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(FF) {
        this._objectRenderer.customRenderFunction = FF
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(FF) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(FF)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(FF) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(FF)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(FF) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(FF)
      }
      set onClear(FF) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(FF)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(FF) {
        this._objectRenderer._waitingRenderList = FF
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
      setMaterialForRendering(FF, jF) {
        this._objectRenderer.setMaterialForRendering(FF, jF)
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
      set boundingBoxSize(FF) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(FF)) return;
        this._boundingBoxSize = FF;
        const jF = this.TE();
        jF && jF.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(FF, jF, pF) {
        let WF, tF, zF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          CF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          qF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          gF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : vF.g.TRILINEAR_SAMPLINGMODE,
          lF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          ZF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          yF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          JF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          RF = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          DF = arguments.length > 13 ? arguments[13] : void 0,
          hF = arguments.length > 14 ? arguments[14] : void 0,
          bF = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          OF = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          YF = !0,
          XF = !1;
        if ("object" === typeof zF) {
          const FF = zF;
          zF = !!FF.generateMipMaps, CF = FF.doNotChangeAspectRatio ?? !0, qF = FF.type ?? 0, gF = !!FF.isCube, iF = FF.samplingMode ?? vF.g.TRILINEAR_SAMPLINGMODE, lF = FF.generateDepthBuffer ?? !0, ZF = !!FF.generateStencilBuffer, yF = !!FF.isMulti, JF = FF.format ?? 5, RF = !!FF.delayAllocation, DF = FF.samples, hF = FF.creationFlags, bF = !!FF.noColorAttachment, OF = !!FF.useSRGBBuffer, WF = FF.colorAttachment, YF = FF.gammaSpace ?? YF, tF = FF.existingObjectRenderer, XF = !!FF.enableClusteredLights
        }
        if (super(null, pF, !zF, void 0, iF, void 0, void 0, void 0, void 0, JF), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new HF.d, this.onAfterUnbindObservable = new HF.d, this.onClearObservable = new HF.d, this.onResizeObservable = new HF.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = oF.q.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(pF = this.TE())) return;
        const QF = this.TE().Gl();
        this._gammaSpace = YF, this._coordinatesMode = vF.g.PROJECTION_MODE, this.name = FF, this.isRenderTarget = !0, this._initialSizeParameter = jF, this._dontDisposeObjectRenderer = !!tF, this._processSizeParameter(jF), this._objectRenderer = tF ?? new sF(FF, pF, {
          numPasses: gF ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: CF,
          enableClusteredLights: XF
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const FF = this._scene;
          if (!this._disableEngineStages)
            for (const jF of FF._beforeRenderTargetClearStage) jF.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(QF) : this.skipInitialClear || QF.clear(this.clearColor ?? FF.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || FF.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const jF of FF._beforeRenderTargetDrawStage) jF.action(this, this._currentFaceIndex, this._currentLayer);
          QF._debugPushGroup && QF._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (QF._debugPopGroup && QF._debugPopGroup(), !this._disableEngineStages)
            for (const jF of this._scene._afterRenderTargetDrawStage) jF.action(this, this._currentFaceIndex, this._currentLayer);
          const FF = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const jF of this._scene._afterRenderTargetPostProcessStage) jF.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = FF), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), QF) : KF.e.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(QF) : this.skipInitialClear || QF.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = QF.onResizeObservable.add((() => {})), this._generateMipMaps = !!zF, this._doNotChangeAspectRatio = CF, yF || (this._renderTargetOptions = {
          generateMipMaps: zF,
          type: qF,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: lF,
          generateStencilBuffer: ZF,
          samples: DF,
          creationFlags: hF,
          noColorAttachment: bF,
          useSRGBBuffer: OF,
          colorAttachment: WF,
          label: this.name
        }, this.samplingMode === vF.g.NEAREST_SAMPLINGMODE && (this.wrapU = vF.g.CLAMP_ADDRESSMODE, this.wrapV = vF.g.CLAMP_ADDRESSMODE), RF || (gF ? (this._renderTarget = pF.Gl().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = vF.g.INVCUBIC_MODE, this._textureMatrix = oF.e.Identity()) : this._renderTarget = pF.Gl().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== DF && (this.samples = DF)))
      }
      createDepthStencilTexture() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          vF = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(FF, jF, pF, HF, oF, vF)
      }
      _processSizeParameter(FF) {
        if (FF.ratio) {
          this._sizeRatio = FF.ratio;
          const jF = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(jF.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(jF.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = FF
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(FF) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(FF))
      }
      addPostProcess(FF) {
        if (!this._postProcessManager) {
          const FF = this.TE();
          if (!FF) return;
          this._postProcessManager = new WF.c(FF), this._postProcesses = new Array
        }
        this._postProcesses.push(FF), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (FF)
            for (const FF of this._postProcesses) FF.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(FF) {
        if (!this._postProcesses) return;
        const jF = this._postProcesses.indexOf(FF); - 1 !== jF && (this._postProcesses.splice(jF, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(FF) {
        this._objectRenderer.refreshRate = FF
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
        const FF = this._size.layers;
        if (FF) return FF;
        const jF = this._size.depth;
        return jF || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(FF) {
        const jF = Math.max(1, this.getRenderSize() * FF);
        this.resize(jF)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(FF) {
        const jF = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const pF = this.TE();
        pF && (this._processSizeParameter(FF), this._renderTarget = jF ? pF.Gl().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : pF.Gl().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(FF, jF)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => pF(55228))).then((FF => this._dumpTools = FF))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const FF = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), FF
      }
      _render() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = this.TE();
        if (!pF) return;
        void 0 !== this.useCameraPostProcesses && (FF = this.useCameraPostProcesses);
        const HF = pF.Gl();
        if (HF._debugPushGroup && HF._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let oF = 0; oF < 6; oF++) this._renderToTarget(oF, FF, jF), pF.incrementRenderId(), pF.resetCachedMaterial();
          else this._renderToTarget(0, FF, jF);
        else
          for (let oF = 0; oF < this.getRenderLayers(); oF++) this._renderToTarget(0, FF, jF, oF), pF.incrementRenderId(), pF.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), HF._debugPopGroup && HF._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(FF, jF) {
        const pF = FF * jF,
          HF = (0, tF.m)(pF + 16384 / (128 + pF));
        return Math.min((0, tF.b)(FF), HF)
      }
      _bindFrameBuffer() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const pF = this.TE();
        if (!pF) return;
        const HF = pF.Gl();
        this._renderTarget && HF.bindFramebuffer(this._renderTarget, this.isCube ? FF : void 0, void 0, void 0, this.ignoreCameraViewport, 0, jF)
      }
      _unbindFrameBuffer(FF, jF) {
        this._renderTarget && FF.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(jF)
        }))
      }
      _prepareFrame(FF, jF, pF, HF) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(jF, pF) : HF && FF.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(jF, pF)
      }
      _renderToTarget(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const oF = this.TE();
        if (!oF) return;
        const vF = oF.Gl();
        this._currentFaceIndex = FF, this._currentLayer = HF, this._currentUseCameraPostProcess = jF, this._currentDumpForDebug = pF, this._prepareFrame(oF, FF, HF, jF), this._objectRenderer.render(FF + HF, !0), this._unbindFrameBuffer(vF, FF), this._texture && this.isCube && 5 === FF && vF.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(FF, jF, pF, HF)
      }
      setRenderingAutoClearDepthStencil(FF, jF) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(FF, jF)
      }
      clone() {
        const FF = this.getSize(),
          jF = new yF(this.name, FF, this.TE(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return jF.hasAlpha = this.hasAlpha, jF.level = this.level, jF.coordinatesMode = this.coordinatesMode, this.renderList && (jF.renderList = this.renderList.slice(0)), jF
      }
      serialize() {
        if (!this.name) return null;
        const FF = super.serialize();
        if (FF.renderTargetSize = this.getRenderSize(), FF.renderList = [], this.renderList)
          for (let jF = 0; jF < this.renderList.length; jF++) FF.renderList.push(this.renderList[jF].id);
        return FF
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.TE().Gl().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const FF = this.TE();
        if (!FF) return;
        let jF = FF.customRenderTargets.indexOf(this);
        jF >= 0 && FF.customRenderTargets.splice(jF, 1);
        for (const pF of FF.cameras) jF = pF.customRenderTargets.indexOf(this), jF >= 0 && pF.customRenderTargets.splice(jF, 1);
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
    yF.REFRESHRATE_RENDER_ONCE = sF.REFRESHRATE_RENDER_ONCE, yF.REFRESHRATE_RENDER_ONEVERYFRAME = sF.REFRESHRATE_RENDER_ONEVERYFRAME, yF.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = sF.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(yF.prototype, "noPrePassRenderer") || Object.defineProperty(yF.prototype, "noPrePassRenderer", (0, ZF.h)("RenderTargetTexture", "noPrePassRenderer"))
  },
  55210: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => zF,
      c: () => CF
    });
    var HF = pF(42944),
      oF = pF(40411),
      vF = pF(39429),
      WF = pF(42661),
      tF = pF(43106);
    const KF = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class zF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF;
        this._fullscreenViewport = new oF.b(0, 0, 1, 1);
        const pF = jF.positions ?? KF.positions,
          vF = jF.indices ?? KF.indices;
        this.engine = FF, this._vertexBuffers = {
          [HF.j.PositionKind]: new HF.j(FF, pF, HF.j.PositionKind, !1, !1, 2)
        }, this._indexBuffer = FF.createIndexBuffer(vF), this._indexBufferLength = vF.length, this._onContextRestoredObserver = FF.el.add((() => {
          this._indexBuffer = FF.createIndexBuffer(vF);
          for (const FF in this._vertexBuffers) {
            this._vertexBuffers[FF]._rebuild()
          }
        }))
      }
      setViewport() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(FF)
      }
      bindBuffers(FF) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, FF)
      }
      applyEffectWrapper(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = jF, this.engine.stencilState.stencilTest = pF, this.engine.enableEffect(FF.drawWrapper), this.bindBuffers(FF.effect), FF.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(FF) {
        return void 0 !== FF.renderTarget
      }
      render(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!FF.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const pF = null === jF ? null : this._isRenderTargetTexture(jF) ? jF.renderTarget : jF;
        pF && this.engine.bindFramebuffer(pF), this.applyEffectWrapper(FF), this.draw(), pF && this.engine.unBindFramebuffer(pF), this.restoreStates()
      }
      dispose() {
        const FF = this._vertexBuffers[HF.j.PositionKind];
        FF && (FF.dispose(), delete this._vertexBuffers[HF.j.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.el.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class CF {
      static RegisterShaderCodeProcessing(FF, jF) {
        jF ? CF._CustomShaderCodeProcessing[FF ?? ""] = jF : delete CF._CustomShaderCodeProcessing[FF ?? ""]
      }
      static _GetShaderCodeProcessing(FF) {
        return CF._CustomShaderCodeProcessing[FF] ?? CF._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(FF) {
        this.options.name = FF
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
      set effect(FF) {
        this._drawWrapper.effect = FF
      }
      constructor(FF) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new vF.d(void 0, !0), this.onApplyObservable = new vF.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...FF,
          name: FF.name || "effectWrapper",
          engine: FF.engine,
          uniforms: FF.uniforms || FF.uniformNames || [],
          uniformNames: void 0,
          samplers: FF.samplers || FF.samplerNames || [],
          samplerNames: void 0,
          attributeNames: FF.attributeNames || ["position"],
          uniformBuffers: FF.uniformBuffers || [],
          defines: FF.defines || "",
          useShaderStore: FF.useShaderStore || !1,
          vertexUrl: FF.vertexUrl || FF.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: FF.fragmentShader || "pass",
          indexParameters: FF.indexParameters,
          blockCompilation: FF.blockCompilation || !1,
          shaderLanguage: FF.shaderLanguage || 0,
          onCompiled: FF.onCompiled || void 0,
          extraInitializations: FF.extraInitializations || void 0,
          extraInitializationsAsync: FF.extraInitializationsAsync || void 0,
          useAsPostProcess: FF.useAsPostProcess ?? !1,
          allowEmptySourceTexture: FF.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), FF.vertexUrl || FF.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.el.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new tF.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const jF = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, jF, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          HF = arguments.length > 2 ? arguments[2] : void 0,
          oF = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, oF && this._importPromises.push(...oF);
        const vF = this.options.engine.isWebGPU && !CF.ForceGLSL;
        this._gatherImports(vF, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(vF && this._webGPUReady ? pF.e(697).then((() => pF(65859))) : pF.e(687).then((() => pF(65710)))), void 0 !== HF && HF(vF, this._importPromises), vF && this._webGPUReady && (this.options.shaderLanguage = 1), FF || this.updateEffect(jF)
      }
      updateEffect() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          HF = arguments.length > 3 ? arguments[3] : void 0,
          oF = arguments.length > 4 ? arguments[4] : void 0,
          vF = arguments.length > 5 ? arguments[5] : void 0,
          tF = arguments.length > 6 ? arguments[6] : void 0,
          KF = arguments.length > 7 ? arguments[7] : void 0;
        const zF = CF._GetShaderCodeProcessing(this.name);
        if (zF?.defineCustomBindings) {
          const HF = jF?.slice() ?? [];
          HF.push(...this.options.uniforms);
          const oF = pF?.slice() ?? [];
          oF.push(...this.options.samplers), FF = zF.defineCustomBindings(this.name, FF, HF, oF), jF = HF, pF = oF
        }
        this.options.defines = FF || "";
        const qF = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let gF;
        gF = this.options.extraInitializationsAsync ? async () => {
          await (qF?.()), await this.options.extraInitializationsAsync()
        }: qF, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: tF ?? this._shaderPath.vertex,
          fragment: KF ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: jF || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: pF || this.options.samplers,
          defines: null !== FF ? FF : "",
          fallbacks: null,
          onCompiled: oF ?? this.options.onCompiled,
          onError: vF ?? null,
          indexParameters: HF || this.options.indexParameters,
          processCodeAfterIncludes: zF?.processCodeAfterIncludes ? (FF, jF) => zF.processCodeAfterIncludes(this.name, FF, jF) : null,
          processFinalCode: zF?.processFinalCode ? (FF, jF) => zF.processFinalCode(this.name, FF, jF) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: gF
        }, this.options.engine) : this._drawWrapper.effect = new WF.e(this._shaderPath, this.options.attributeNames, jF || this.options.uniforms, pF || this.options.samplerNames, this.options.engine, FF, void 0, oF || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, gF), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !FF && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), CF._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.Gl().el.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    CF.ForceGLSL = !1, CF._CustomShaderCodeProcessing = {}
  },
  55228: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      Dispose: () => JF,
      DumpData: () => yF,
      DumpDataAsync: () => ZF,
      DumpFramebuffer: () => sF,
      DumpTools: () => RF,
      EncodeImageAsync: () => lF,
      RegisterDumpTools: () => hF
    });
    var HF = pF(42813),
      oF = pF(55210),
      vF = pF(42910),
      WF = pF(39433),
      tF = pF(39427),
      KF = pF(41093),
      zF = pF(42869),
      CF = pF(42815);
    let qF = null;
    async function gF() {
      return qF || (qF = async function() {
        const FF = tF.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        FF instanceof OffscreenCanvas && KF.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: jF
        } = await Promise.resolve().then((() => pF(42657)));
        if (!jF.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const HF = new jF(FF, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        tF.e.Instances.pop(), tF.e.OnEnginesDisposedObservable.add((FF => {
          HF && FF !== HF && !HF.BX && 0 === tF.e.Instances.length && JF()
        })), HF.getCaps().parallelShaderCompile = void 0;
        const vF = new oF.b(HF),
          {
            passPixelShader: WF
          } = await pF.e(705).then((() => pF(65917))),
          zF = new oF.c({
            engine: HF,
            name: WF.name,
            fragmentShader: WF.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: FF,
          dumpEngine: {
            engine: HF,
            renderer: vF,
            wrapper: zF
          }
        }
      }()), await qF
    }
    let iF = (() => {
      var FF;
      let jF, pF = [];
      return FF = class {
        static async EncodeImageAsync(FF, jF, pF, HF, oF, WF) {
          const tF = await gF(),
            KF = tF.dumpEngine;
          KF.engine.setSize(jF, pF, !0);
          const zF = KF.engine.createRawTexture(FF, jF, pF, 5, !1, !oF, 1);
          return KF.renderer.setViewport(), KF.renderer.applyEffectWrapper(KF.wrapper), KF.wrapper.effect._bindTexture("textureSampler", zF), KF.renderer.draw(), zF.dispose(), await new Promise(((FF, jF) => {
            vF.l.ToBlob(tF.canvas, (pF => {
              pF ? FF(pF) : jF(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), HF, WF)
          }))
        }
      }, (() => {
        const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [CF.e], (0, HF.i)(FF, null, jF, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: FF => "EncodeImageAsync" in FF,
            get: FF => FF.EncodeImageAsync
          },
          metadata: oF
        }, null, pF), oF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: oF
        }), (0, HF.k)(FF, pF)
      })(), FF
    })();
    const lF = iF.EncodeImageAsync;
    async function sF(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        vF = arguments.length > 5 ? arguments[5] : void 0,
        WF = arguments.length > 6 ? arguments[6] : void 0;
      const tF = await pF.readPixels(0, 0, FF, jF);
      yF(FF, jF, new Uint8Array(tF.buffer), HF, oF, vF, !0, void 0, WF)
    }
    async function ZF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        oF = arguments.length > 4 ? arguments[4] : void 0,
        tF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        CF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        qF = arguments.length > 7 ? arguments[7] : void 0;
      if (pF instanceof Float32Array) {
        const FF = new Uint8Array(pF.length);
        let jF = pF.length;
        for (; jF--;) {
          const HF = pF[jF];
          FF[jF] = Math.round(255 * (0, WF.Clamp)(HF))
        }
        pF = FF
      }
      const gF = await iF.EncodeImageAsync(pF, FF, jF, HF, tF, qF);
      void 0 !== oF && vF.l.DownloadBlob(gF, oF), gF.type !== HF && KF.e.Warn(`DumpData: The requested mimeType '${HF}' is not supported. The result has mimeType '${gF.type}' instead.`);
      const lF = await gF.arrayBuffer();
      return CF ? lF : `data:${HF};base64,${(0,zF.k)(lF)}`
    }

    function yF(FF, jF, pF, HF) {
      let oF = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== oF || HF || (oF = ""), ZF(FF, jF, pF, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", oF, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((FF => {
        HF && HF(FF)
      }))
    }

    function JF() {
      qF && (qF?.then((FF => {
        FF.canvas instanceof HTMLCanvasElement && FF.canvas.remove(), FF.dumpEngine && (FF.dumpEngine.engine.dispose(), FF.dumpEngine.renderer.dispose(), FF.dumpEngine.wrapper.dispose())
      })), qF = null)
    }
    const RF = {
      DumpData: yF,
      DumpDataAsync: ZF,
      DumpFramebuffer: sF,
      Dispose: JF
    };
    let DF = !1;

    function hF() {
      if (DF) return;
      DF = !0;
      vF.l.DumpData = yF, vF.l.DumpDataAsync = ZF, vF.l.DumpFramebuffer = sF
    }
  },
  55217: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => iF,
      e: () => lF,
      h: () => sF
    });
    var HF = pF(43248),
      oF = pF(55221),
      vF = pF(42813),
      WF = pF(55202),
      tF = pF(42835),
      KF = pF(55226),
      zF = pF(42815);
    class CF extends WF.c {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(FF, jF) {
        let pF = arguments.length > 4 ? arguments[4] : void 0;
        const HF = {
          size: "number" === typeof jF ? jF : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: pF,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...jF
        };
        super(FF, KF.h.FragmentUrl, {
          effectWrapper: "number" !== typeof jF && jF.effectWrapper ? void 0 : new KF.h(FF, pF, HF),
          ...HF
        })
      }
      static _Parse(FF, jF, pF, HF) {
        return tF.b.Parse((() => new CF(FF.name, FF.options, jF, FF.renderTargetSamplingMode, FF._engine, FF.reusable)), FF, pF, HF)
      }
    }(() => {
      var FF;
      let jF, pF = WF.c,
        HF = [];
      FF = class extends pF {
        get face() {
          return this._effectWrapper.face
        }
        set face(FF) {
          this._effectWrapper.face = FF
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(FF, jF) {
          let pF = arguments.length > 4 ? arguments[4] : void 0;
          const oF = {
            size: "number" === typeof jF ? jF : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: pF,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...jF
          };
          super(FF, KF.h.FragmentUrl, {
            effectWrapper: "number" !== typeof jF && jF.effectWrapper ? void 0 : new KF.e(FF, pF, oF),
            ...oF
          }), (0, vF.k)(this, HF)
        }
        static _Parse(jF, pF, HF, oF) {
          return tF.b.Parse((() => new FF(jF.name, jF.options, pF, jF.renderTargetSamplingMode, jF._engine, jF.reusable)), jF, HF, oF)
        }
      }, (() => {
        const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(pF[Symbol.metadata] ?? null) : void 0;
        jF = [(0, zF.I)()], (0, vF.i)(FF, null, jF, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: FF => "face" in FF,
            get: FF => FF.face
          },
          metadata: oF
        }, null, HF), oF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: oF
        })
      })()
    })();
    var qF = pF(39433),
      gF = pF(42882);

    function iF(FF, jF, pF, HF, oF, vF, tF, KF) {
      const zF = jF.Gl();
      return jF.isReady = !1, oF = oF ?? jF.samplingMode, HF = HF ?? jF.type, vF = vF ?? jF.format, tF = tF ?? jF.width, KF = KF ?? jF.height, -1 === HF && (HF = 0), new Promise((CF => {
        const qF = new WF.c("postprocess", FF, null, null, 1, null, oF, zF, !1, void 0, HF, void 0, null, !1, vF);
        qF.externalTextureSamplerBinding = !0;
        const gF = zF.createRenderTargetTexture({
          width: tF,
          height: KF
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: oF,
          type: HF,
          format: vF
        });
        qF.onEffectCreatedObservable.addOnce((FF => {
          FF.executeWhenCompiled((() => {
            qF.onApply = FF => {
              FF._bindTexture("textureSampler", jF), FF.setFloat2("scale", 1, 1)
            }, pF.postProcessManager.directRender([qF], gF, !0), zF.restoreDefaultFramebuffer(), zF._releaseTexture(jF), qF && qF.dispose(), gF._swapAndDie(jF), jF.type = HF, jF.format = 5, jF.isReady = !0, CF(jF)
          }))
        }))
      }))
    }
    async function lF(FF, jF, vF) {
      let tF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        KF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        zF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        CF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(FF) {
        if (FF.isReady()) return;
        if (FF.loadingError) throw new Error(FF.errorObject?.message || `Texture ${FF.name} errored while loading.`);
        const jF = FF.onLoadObservable;
        if (jF) return await new Promise((FF => jF.addOnce((() => FF()))));
        const pF = FF._texture?.onLoadedObservable;
        if (pF) return await new Promise((FF => pF.addOnce((() => FF()))));
        throw new Error(`Cannot determine readiness of texture ${FF.name}.`)
      }(FF);
      const gF = FF.getInternalTexture(),
        iF = FF.is3D || !!gF?.is3D,
        {
          width: lF,
          height: sF
        } = FF.getSize(),
        ZF = jF ?? lF,
        yF = vF ?? sF;
      if (zF || iF || function(FF) {
          switch (FF) {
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
        }(FF.textureFormat) || ZF !== lF || yF !== sF) {
        if (FF.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${zF?"RTT":"compression"} is not supported.`);
        return await async function(FF, jF, vF, tF, KF) {
          let zF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const CF = FF.TE(),
            qF = CF.Gl(),
            gF = FF.getInternalTexture(),
            iF = FF.is3D || !!gF?.is3D;
          let lF;
          if (qF.isWebGPU ? iF ? await pF.e(701).then((() => pF(65893))) : FF.isCube ? await pF.e(702).then((() => pF(65897))) : await pF.e(703).then((() => pF(65902))) : iF ? await pF.e(698).then((() => pF(65880))) : FF.isCube ? await pF.e(699).then((() => pF(65885))) : await pF.e(700).then((() => pF(65887))), iF) lF = new WF.c("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: HF.g.NEAREST_NEAREST_MIPNEAREST,
            engine: qF,
            shaderLanguage: qF.isWebGPU ? 1 : 0
          });
          else if (FF.isCube) {
            const FF = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            lF = new WF.c("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: HF.g.NEAREST_NEAREST_MIPNEAREST,
              engine: qF,
              defines: FF[tF],
              shaderLanguage: qF.isWebGPU ? 1 : 0
            })
          } else lF = new WF.c("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: HF.g.NEAREST_NEAREST_MIPNEAREST,
            engine: qF,
            shaderLanguage: qF.isWebGPU ? 1 : 0
          });
          await new Promise((FF => {
            lF.onEffectCreatedObservable.addOnce((jF => {
              jF.executeWhenCompiled((() => {
                FF(0)
              }))
            }))
          }));
          const sF = new oF.d("temp", {
            width: jF,
            height: vF
          }, CF, !1);
          lF.onApply = function(jF) {
            jF.setTexture("textureSampler", FF), jF.setFloat("lod", KF), jF.setInt("gamma", FF.gammaSpace ? 1 : 0), iF && jF.setFloat("slice", zF)
          };
          try {
            if (sF.renderTarget && gF) {
              const pF = gF.samplingMode;
              0 !== KF ? FF.updateSamplingMode(HF.g.NEAREST_NEAREST_MIPNEAREST) : FF.updateSamplingMode(HF.g.NEAREST_NEAREST), CF.postProcessManager.directRender([lF], sF.renderTarget, !0), FF.updateSamplingMode(pF);
              const oF = await qF.readPixels(0, 0, jF, vF),
                WF = new Uint8Array(oF.buffer, oF.byteOffset, oF.byteLength);
              return qF.unBindFramebuffer(sF.renderTarget), WF
            }
            throw Error("Render to texture failed.")
          } finally {
            sF.dispose(), lF.dispose()
          }
        }(FF, ZF, yF, tF, KF, CF)
      }
      let JF = await FF.readPixels(tF, KF);
      if (!JF) throw new Error(`Failed to read pixels from texture ${FF.name}.`);
      if (JF instanceof Float32Array) {
        const FF = new Uint8Array(JF.length);
        let jF = JF.length;
        for (; jF--;) {
          const pF = JF[jF];
          FF[jF] = Math.round(255 * (0, qF.Clamp)(pF))
        }
        JF = FF
      }
      const RF = ZF * yF,
        DF = 4 * RF;
      if (JF.length !== DF) {
        const FF = 0 === RF ? 0 : JF.length / RF;
        if (1 === FF || 2 === FF || 3 === FF) {
          const jF = new Uint8Array(DF);
          for (let pF = 0, HF = 0, oF = 0; pF < RF; pF++, oF += 4) {
            const pF = JF[HF++];
            if (1 === FF) {
              jF[oF] = pF, jF[oF + 1] = pF, jF[oF + 2] = pF, jF[oF + 3] = 255;
              continue
            }
            const vF = JF[HF++];
            2 !== FF ? (jF[oF] = pF, jF[oF + 1] = vF, jF[oF + 2] = JF[HF++], jF[oF + 3] = 255) : (jF[oF] = pF, jF[oF + 1] = vF, jF[oF + 2] = 0, jF[oF + 3] = 255)
          }
          return jF
        }
      }
      return JF
    }
    const sF = {
      CreateResizedCopy: function(FF, jF, pF) {
        let vF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const WF = FF.TE(),
          tF = WF.Gl(),
          KF = new oF.d("resized" + FF.name, {
            width: jF,
            height: pF
          }, WF, !FF.noMipmap, !0, FF._texture.type, !1, FF.samplingMode, !1);
        KF.wrapU = FF.wrapU, KF.wrapV = FF.wrapV, KF.uOffset = FF.uOffset, KF.vOffset = FF.vOffset, KF.uScale = FF.uScale, KF.vScale = FF.vScale, KF.uAng = FF.uAng, KF.vAng = FF.vAng, KF.wAng = FF.wAng, KF.coordinatesIndex = FF.coordinatesIndex, KF.level = FF.level, KF.anisotropicFilteringLevel = FF.anisotropicFilteringLevel, KF._texture.isReady = !1, FF.wrapU = HF.g.CLAMP_ADDRESSMODE, FF.wrapV = HF.g.CLAMP_ADDRESSMODE;
        const zF = new CF("pass", 1, null, vF ? HF.g.BILINEAR_SAMPLINGMODE : HF.g.NEAREST_SAMPLINGMODE, tF, !1, 0);
        return zF.externalTextureSamplerBinding = !0, zF.onEffectCreatedObservable.addOnce((jF => {
          jF.executeWhenCompiled((() => {
            zF.onApply = function(jF) {
              jF.setTexture("textureSampler", FF)
            };
            const jF = KF.renderTarget;
            jF && (WF.postProcessManager.directRender([zF], jF), tF.unBindFramebuffer(jF), KF.disposeFramebufferObjects(), zF.dispose(), KF.getInternalTexture().isReady = !0)
          }))
        })), KF
      },
      ApplyPostProcess: iF,
      ToHalfFloat: gF.k,
      FromHalfFloat: gF.c,
      GetTextureDataAsync: lF
    }
  },
  55202: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => lF
    });
    var HF = pF(42813),
      oF = pF(42920),
      vF = pF(39429),
      WF = pF(39410),
      tF = pF(42661),
      KF = pF(42815),
      zF = pF(42835),
      CF = pF(39443),
      qF = pF(42709),
      gF = pF(42745),
      iF = pF(55210);
    let lF = (() => {
        var FF;
        let jF, tF, qF, lF, sF, yF, JF, RF, DF, hF, bF, OF, YF, XF, QF, mF, IF = [],
          MF = [],
          TF = [],
          LF = [],
          xF = [],
          fF = [],
          aF = [],
          VF = [],
          EF = [],
          dF = [],
          nF = [],
          BF = [],
          AF = [],
          UF = [],
          eF = [],
          GF = [],
          SF = [],
          wF = [],
          cF = [],
          uF = [],
          rF = [],
          kF = [],
          PF = [],
          NF = [],
          Fj = [],
          jj = [],
          pj = [],
          Hj = [],
          oj = [];
        return FF = class {
          static get ForceGLSL() {
            return iF.c.ForceGLSL
          }
          static set ForceGLSL(FF) {
            iF.c.ForceGLSL = FF
          }
          static RegisterShaderCodeProcessing(FF, jF) {
            iF.c.RegisterShaderCodeProcessing(FF, jF)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(FF) {
            this._effectWrapper.name = FF
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(FF) {
            this._effectWrapper.alphaMode = FF
          }
          get samples() {
            return this._samples
          }
          set samples(FF) {
            this._samples = Math.min(FF, this._engine.getCaps().maxMSAASamples), this._textures.forEach((FF => {
              FF.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(FF) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), FF && (this._onActivateObserver = this.onActivateObservable.add(FF))
          }
          set onSizeChanged(FF) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(FF)
          }
          set onApply(FF) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(FF)
          }
          set onBeforeRender(FF) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(FF)
          }
          set onAfterRender(FF) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(FF)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(FF) {
            this._forcedOutputTexture = FF
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.iFF
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.FpF(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(jF, pF, tF, KF, zF, CF) {
            let qF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              gF = arguments.length > 7 ? arguments[7] : void 0,
              lF = arguments.length > 8 ? arguments[8] : void 0,
              sF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              yF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              JF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              RF = arguments.length > 12 ? arguments[12] : void 0,
              DF = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              hF = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              bF = arguments.length > 15 ? arguments[15] : void 0,
              OF = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, HF.k)(this, IF), null), this.uniqueId = (0, HF.k)(this, MF, void 0), this.width = ((0, HF.k)(this, TF), (0, HF.k)(this, LF, -1)), this.height = ((0, HF.k)(this, xF), (0, HF.k)(this, fF, -1)), this.nodeMaterialSource = ((0, HF.k)(this, aF), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, HF.k)(this, VF, void 0), this.clearColor = ((0, HF.k)(this, EF), (0, HF.k)(this, dF, void 0)), this.autoClear = ((0, HF.k)(this, nF), (0, HF.k)(this, BF, !0)), this.forceAutoClearInAlphaMode = ((0, HF.k)(this, AF), (0, HF.k)(this, UF, !1)), this.alphaConstants = ((0, HF.k)(this, eF), (0, HF.k)(this, GF, void 0)), this.animations = ((0, HF.k)(this, SF), []), this.enablePixelPerfectMode = (0, HF.k)(this, wF, !1), this.forceFullscreenViewport = ((0, HF.k)(this, cF), (0, HF.k)(this, uF, !0)), this.inspectableCustomProperties = (0, HF.k)(this, rF), this.scaleMode = (0, HF.k)(this, kF, 1), this.alwaysForcePOT = ((0, HF.k)(this, PF), (0, HF.k)(this, NF, !1)), this._samples = ((0, HF.k)(this, Fj), (0, HF.k)(this, jj, 1)), this.adaptScaleToCurrentViewport = ((0, HF.k)(this, pj), (0, HF.k)(this, Hj, !1)), this.doNotSerialize = ((0, HF.k)(this, oj), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new oF.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new WF.o(1, 1), this._texelSize = WF.o.Zero(), this.onActivateObservable = new vF.d, this.onSizeChangedObservable = new vF.d, this.onApplyObservable = new vF.d, this.onBeforeRenderObservable = new vF.d, this.onAfterRenderObservable = new vF.d, this.aE = new vF.d, ZF();
            let YF, XF = 1,
              QF = null;
            if (tF && !Array.isArray(tF)) {
              const FF = tF;
              tF = FF.uniforms ?? null, KF = FF.samplers ?? null, XF = FF.size ?? 1, CF = FF.camera ?? null, qF = FF.samplingMode ?? 1, gF = FF.engine, lF = FF.reusable, sF = Array.isArray(FF.defines) ? FF.defines.join("\n") : FF.defines ?? null, yF = FF.textureType ?? 0, JF = FF.vertexUrl ?? "postprocess", RF = FF.indexParameters, DF = FF.blockCompilation ?? !1, hF = FF.textureFormat ?? 5, bF = FF.shaderLanguage ?? 0, QF = FF.uniformBuffers ?? null, OF = FF.extraInitializations, YF = FF.effectWrapper
            } else zF && (XF = "number" === typeof zF ? zF : {
              width: zF.width,
              height: zF.height
            });
            if (this._useExistingThinPostProcess = !!YF, this._effectWrapper = YF ?? new iF.c({
                name: jF,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: pF,
                engine: gF || CF?.TE().Gl(),
                uniforms: tF,
                samplers: KF,
                uniformBuffers: QF,
                defines: sF,
                vertexUrl: JF,
                indexParameters: RF,
                blockCompilation: !0,
                shaderLanguage: bF,
                extraInitializations: void 0
              }), this.name = jF, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != CF ? (this.iFF = CF, this._scene = CF.TE(), CF.attachPostProcess(this), this._engine = this._scene.Gl(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : gF && (this._engine = gF, this._engine.postProcesses.push(this)), this._options = XF, this.renderTargetSamplingMode = qF || 1, this._reusable = lF || !1, this._textureType = yF, this._textureFormat = hF, this._shaderLanguage = bF || 0, this._samplers = KF || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = pF, this._vertexUrl = JF, this._parameters = tF || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = QF || [], this._indexParameters = RF, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const jF = [];
              this._gatherImports(this._engine.isWebGPU && !FF.ForceGLSL, jF), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(DF, sF, OF, jF)
            }
          }
          _gatherImports() {
            let FF = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? FF.push(Promise.all([pF.e(697).then((() => pF(65859)))])) : FF.push(Promise.all([pF.e(687).then((() => pF(65710)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          Gl() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(FF) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = FF, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new oF.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              HF = arguments.length > 3 ? arguments[3] : void 0,
              oF = arguments.length > 4 ? arguments[4] : void 0,
              vF = arguments.length > 5 ? arguments[5] : void 0,
              WF = arguments.length > 6 ? arguments[6] : void 0,
              tF = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(FF, jF, pF, HF, oF, vF, WF, tF), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(FF, jF) {
            let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let oF = 0; oF < this._textureCache.length; oF++)
              if (this._textureCache[oF].texture.width === FF.width && this._textureCache[oF].texture.height === FF.height && this._textureCache[oF].postProcessChannel === pF && this._textureCache[oF].texture._generateDepthBuffer === jF.generateDepthBuffer && this._textureCache[oF].texture.samples === jF.samples) return this._textureCache[oF].texture;
            const HF = this._engine.createRenderTargetTexture(FF, jF);
            return this._textureCache.push({
              texture: HF,
              postProcessChannel: pF,
              lastUsedRenderId: -1
            }), HF
          }
          _flushTextureCache() {
            const FF = this._renderId;
            for (let jF = this._textureCache.length - 1; jF >= 0; jF--)
              if (FF - this._textureCache[jF].lastUsedRenderId > 100) {
                let FF = !1;
                for (let pF = 0; pF < this._textures.length; pF++)
                  if (this._textures.data[pF] === this._textureCache[jF].texture) {
                    FF = !0;
                    break
                  } FF || (this._textureCache[jF].texture.dispose(), this._textureCache.splice(jF, 1))
              }
          }
          resize(FF, jF) {
            let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = FF, this.height = jF;
            let vF = null;
            if (pF)
              for (let KF = 0; KF < pF._postProcesses.length; KF++)
                if (null !== pF._postProcesses[KF]) {
                  vF = pF._postProcesses[KF];
                  break
                } const WF = {
                width: this.width,
                height: this.height
              },
              tF = {
                generateMipMaps: HF,
                generateDepthBuffer: oF || vF === this,
                generateStencilBuffer: (oF || vF === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(WF, tF, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(WF, tF, 1)), this._texelSize.FpF(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let FF;
            if (this._shareOutputWithPostProcess) FF = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) FF = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let jF;
              FF = this.inputTexture;
              for (let pF = 0; pF < this._textureCache.length; pF++)
                if (this._textureCache[pF].texture === FF) {
                  jF = this._textureCache[pF];
                  break
                } jF && (jF.lastUsedRenderId = this._renderId)
            }
            return FF
          }
          activate(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              pF = arguments.length > 2 ? arguments[2] : void 0;
            const HF = null === FF || void 0 !== FF.cameraRigMode ? FF || this.iFF : null,
              oF = HF?.TE() ?? FF,
              vF = oF.Gl(),
              WF = vF.getCaps().maxTextureSize,
              tF = (jF ? jF.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              KF = (jF ? jF.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let zF = this._options.width || tF,
              CF = this._options.height || KF;
            const qF = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let iF = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const FF = vF.currentViewport;
                FF && (zF *= FF.width, CF *= FF.height)
              }(qF || this.alwaysForcePOT) && (this._options.width || (zF = vF.needPOTTextures ? (0, gF.f)(zF, WF, this.scaleMode) : zF), this._options.height || (CF = vF.needPOTTextures ? (0, gF.f)(CF, WF, this.scaleMode) : CF)), this.width === zF && this.height === CF && (iF = this._getTarget()) || this.resize(zF, CF, HF, qF, pF), this._textures.forEach((FF => {
                FF.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(FF, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return iF || (iF = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.FpF(tF / zF, KF / CF), this._engine.bindFramebuffer(iF, 0, tF, KF, this.forceFullscreenViewport)) : (this._scaleRatio.FpF(1, 1), this._engine.bindFramebuffer(iF, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(HF), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : oF.clearColor, oF._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), iF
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
            let FF;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.Gl().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), FF = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", FF?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let FF = this._textureCache.length - 1; FF >= 0; FF--) this._textureCache[FF].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(FF) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = FF.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(FF) {
            let jF;
            if (FF = FF || this.iFF, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (jF = this._parentContainer.postProcesses.indexOf(this), jF > -1 && this._parentContainer.postProcesses.splice(jF, 1), this._parentContainer = null), jF = this._engine.postProcesses.indexOf(this), -1 !== jF && this._engine.postProcesses.splice(jF, 1), this.aE.notifyObservers(), FF) {
              if (FF.detachPostProcess(this), jF = FF._postProcesses.indexOf(this), 0 === jF && FF._postProcesses.length > 0) {
                const FF = this.iFF._getFirstPostProcess();
                FF && FF.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const FF = zF.b.Serialize(this),
              jF = this.getCamera() || this._scene && this._scene.activeCamera;
            return FF.customType = "BABYLON." + this.getClassName(), FF.cameraId = jF ? jF.id : null, FF.reusable = this._reusable, FF.textureType = this._textureType, FF.fragmentUrl = this._fragmentUrl, FF.parameters = this._parameters, FF.samplers = this._samplers, FF.uniformBuffers = this._uniformBuffers, FF.options = this._options, FF.defines = this._postProcessDefines, FF.textureFormat = this._textureFormat, FF.vertexUrl = this._vertexUrl, FF.indexParameters = this._indexParameters, FF
          }
          clone() {
            const jF = this.serialize();
            jF._engine = this._engine, jF.cameraId = null;
            const pF = FF.Parse(jF, this._scene, "");
            return pF ? (pF.onActivateObservable = this.onActivateObservable.clone(), pF.onSizeChangedObservable = this.onSizeChangedObservable.clone(), pF.onApplyObservable = this.onApplyObservable.clone(), pF.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), pF.onAfterRenderObservable = this.onAfterRenderObservable.clone(), pF._prePassEffectConfiguration = this._prePassEffectConfiguration, pF) : null
          }
          static Parse(FF, jF, pF) {
            const HF = (0, CF.c)(FF.customType);
            if (!HF || !HF._Parse) return null;
            const oF = jF ? jF.getCameraById(FF.cameraId) : null;
            return HF._Parse(FF, oF, jF, pF)
          }
          static _Parse(jF, pF, HF, oF) {
            return zF.b.Parse((() => new FF(jF.name, jF.fragmentUrl, jF.parameters, jF.samplers, jF.options, pF, jF.renderTargetSamplingMode, jF._engine, jF.reusable, jF.defines, jF.textureType, jF.vertexUrl, jF.indexParameters, !1, jF.textureFormat)), jF, HF, oF)
          }
        }, (() => {
          const pF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          jF = [(0, KF.I)()], tF = [(0, KF.I)()], qF = [(0, KF.I)()], lF = [(0, KF.I)()], sF = [(0, KF.I)()], yF = [(0, KF.l)()], JF = [(0, KF.I)()], RF = [(0, KF.I)()], DF = [(0, KF.I)()], hF = [(0, KF.I)()], bF = [(0, KF.I)()], OF = [(0, KF.I)()], YF = [(0, KF.I)()], XF = [(0, KF.I)()], QF = [(0, KF.I)("samples")], mF = [(0, KF.I)()], (0, HF.i)(FF, null, tF, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: FF => "name" in FF,
              get: FF => FF.name
            },
            metadata: pF
          }, null, IF), (0, HF.i)(FF, null, DF, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "alphaMode" in FF,
              get: FF => FF.alphaMode
            },
            metadata: pF
          }, null, IF), (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: FF => "uniqueId" in FF,
              get: FF => FF.uniqueId,
              set: (FF, jF) => {
                FF.uniqueId = jF
              }
            },
            metadata: pF
          }, MF, TF), (0, HF.i)(null, null, qF, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: FF => "width" in FF,
              get: FF => FF.width,
              set: (FF, jF) => {
                FF.width = jF
              }
            },
            metadata: pF
          }, LF, xF), (0, HF.i)(null, null, lF, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: FF => "height" in FF,
              get: FF => FF.height,
              set: (FF, jF) => {
                FF.height = jF
              }
            },
            metadata: pF
          }, fF, aF), (0, HF.i)(null, null, sF, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "renderTargetSamplingMode" in FF,
              get: FF => FF.renderTargetSamplingMode,
              set: (FF, jF) => {
                FF.renderTargetSamplingMode = jF
              }
            },
            metadata: pF
          }, VF, EF), (0, HF.i)(null, null, yF, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "clearColor" in FF,
              get: FF => FF.clearColor,
              set: (FF, jF) => {
                FF.clearColor = jF
              }
            },
            metadata: pF
          }, dF, nF), (0, HF.i)(null, null, JF, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: FF => "autoClear" in FF,
              get: FF => FF.autoClear,
              set: (FF, jF) => {
                FF.autoClear = jF
              }
            },
            metadata: pF
          }, BF, AF), (0, HF.i)(null, null, RF, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "forceAutoClearInAlphaMode" in FF,
              get: FF => FF.forceAutoClearInAlphaMode,
              set: (FF, jF) => {
                FF.forceAutoClearInAlphaMode = jF
              }
            },
            metadata: pF
          }, UF, eF), (0, HF.i)(null, null, hF, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: FF => "alphaConstants" in FF,
              get: FF => FF.alphaConstants,
              set: (FF, jF) => {
                FF.alphaConstants = jF
              }
            },
            metadata: pF
          }, GF, SF), (0, HF.i)(null, null, bF, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "enablePixelPerfectMode" in FF,
              get: FF => FF.enablePixelPerfectMode,
              set: (FF, jF) => {
                FF.enablePixelPerfectMode = jF
              }
            },
            metadata: pF
          }, wF, cF), (0, HF.i)(null, null, OF, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: FF => "forceFullscreenViewport" in FF,
              get: FF => FF.forceFullscreenViewport,
              set: (FF, jF) => {
                FF.forceFullscreenViewport = jF
              }
            },
            metadata: pF
          }, uF, rF), (0, HF.i)(null, null, YF, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "scaleMode" in FF,
              get: FF => FF.scaleMode,
              set: (FF, jF) => {
                FF.scaleMode = jF
              }
            },
            metadata: pF
          }, kF, PF), (0, HF.i)(null, null, XF, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: FF => "alwaysForcePOT" in FF,
              get: FF => FF.alwaysForcePOT,
              set: (FF, jF) => {
                FF.alwaysForcePOT = jF
              }
            },
            metadata: pF
          }, NF, Fj), (0, HF.i)(null, null, QF, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: FF => "_samples" in FF,
              get: FF => FF._samples,
              set: (FF, jF) => {
                FF._samples = jF
              }
            },
            metadata: pF
          }, jj, pj), (0, HF.i)(null, null, mF, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: FF => "adaptScaleToCurrentViewport" in FF,
              get: FF => FF.adaptScaleToCurrentViewport,
              set: (FF, jF) => {
                FF.adaptScaleToCurrentViewport = jF
              }
            },
            metadata: pF
          }, Hj, oj), pF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pF
          })
        })(), FF
      })(),
      sF = !1;

    function ZF() {
      sF || (sF = !0, qF.b.prototype.setTextureFromPostProcess = function(FF, jF, pF) {
        let HF = null;
        jF && (jF._forcedOutputTexture ? HF = jF._forcedOutputTexture : jF._textures.data[jF._currentRenderTextureInd] && (HF = jF._textures.data[jF._currentRenderTextureInd])), this._bindTexture(FF, HF?.texture ?? null, pF)
      }, qF.b.prototype.setTextureFromPostProcessOutput = function(FF, jF, pF) {
        this._bindTexture(FF, jF?._outputTexture?.texture ?? null, pF)
      }, tF.e.prototype.setTextureFromPostProcess = function(FF, jF) {
        this._engine.setTextureFromPostProcess(this._samplers[FF], jF, FF)
      }, tF.e.prototype.setTextureFromPostProcessOutput = function(FF, jF) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[FF], jF, FF)
      }, (0, CF.d)("BABYLON.PostProcess", lF))
    }
  },
  55226: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      h: () => vF
    });
    var HF = pF(55210),
      oF = pF(39427);
    class vF extends HF.c {
      _gatherImports(FF, jF) {
        FF ? (this._webGPUReady = !0, jF.push(Promise.all([pF.e(704).then((() => pF(65908)))]))) : jF.push(Promise.all([pF.e(705).then((() => pF(65917)))])), super._gatherImports(FF, jF)
      }
      constructor(FF) {
        let jF = arguments.length > 2 ? arguments[2] : void 0;
        const pF = {
          name: FF,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || oF.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: vF.FragmentUrl,
          ...jF
        };
        pF.engine || (pF.engine = oF.e.LastCreatedEngine), super(pF)
      }
    }
    vF.FragmentUrl = "pass";
    class WF extends HF.c {
      _gatherImports(FF, jF) {
        FF ? (this._webGPUReady = !0, jF.push(Promise.all([pF.e(706).then((() => pF(65924)))]))) : jF.push(Promise.all([pF.e(707).then((() => pF(65932)))])), super._gatherImports(FF, jF)
      }
      constructor(FF) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: FF,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || oF.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: WF.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(FF) {
        if (!(FF < 0 || FF > 5)) switch (this._face = FF, this._face) {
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
    WF.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);