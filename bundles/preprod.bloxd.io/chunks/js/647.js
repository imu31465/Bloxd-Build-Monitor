export const id = 647;
export const ids = [647];
export const modules = {
  55569: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => nV
    });
    var tV = PV(39997),
      pV = PV(39969),
      fV = PV(43789),
      IV = PV(43486),
      SV = PV(43274),
      gV = PV(41666),
      jV = PV(43472),
      ZV = PV(43496),
      cV = PV(39982),
      bV = PV(43232),
      kV = PV(43448),
      LV = PV(43531);
    class TV {
      get renderList() {
        return this._renderList
      }
      set renderList(VV) {
        this._renderList !== VV && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), VV && (this._unObserveRenderList = (0, cV.h)(VV, this._renderListHasChanged)), this._renderList = VV)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(VV) {
        VV !== this._disableImageProcessing && (this._disableImageProcessing = VV, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(VV) {
        this._disableDepthPrePass = VV, this._renderingManager.disableDepthPrePass = VV
      }
      get name() {
        return this._name
      }
      set name(VV) {
        if (this._name !== VV) {
          if (this._name = VV, this._sceneUBOs)
            for (let VV = 0; VV < this._sceneUBOs.length; ++VV) this._sceneUBOs[VV].name = `Scene ubo #${VV} for ${this.name}`;
          if (this._scene)
            for (let VV = 0; VV < this._renderPassIds.length; ++VV) {
              const XV = this._renderPassIds[VV];
              this._engine._renderPassNames[XV] = `${this._name}#${VV}`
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
      setMaterialForRendering(VV, XV) {
        let PV;
        PV = Array.isArray(VV) ? VV : [VV];
        for (let tV = 0; tV < PV.length; ++tV)
          for (let VV = 0; VV < this.options.numPasses; ++VV) {
            let pV = PV[tV];
            PV[tV].mJ && (pV = PV[tV].RgV), pV.setMaterialForRenderPass(this._renderPassIds[VV], void 0 !== XV ? Array.isArray(XV) ? XV[VV] : XV : void 0)
          }
      }
      _freezeActiveMeshes(VV) {
        this._freezeActiveMeshesCancel = (0, bV.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, VV)
            for (let VV = 0; VV < this._activeMeshes.length; VV++) this._activeMeshes.data[VV]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((VV, XV) => {
          this._freezeActiveMeshesCancel = null, XV ? (gV.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), VV && gV.d.Error(VV)) : (gV.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), VV && (gV.d.Error(VV), VV.stack && gV.d.Error(VV.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let VV = 0; VV < this._activeMeshes.length; VV++) this._activeMeshes.data[VV]._unFreeze();
        this._isFrozen = !1
      }
      constructor(VV, XV, PV) {
        this._unObserveRenderList = null, this._renderListHasChanged = (VV, XV) => {
          const PV = this._renderList ? this._renderList.length : 0;
          if (0 === XV && PV > 0 || 0 === PV)
            for (const tV of this._scene.meshes) tV._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new tV.b, this.onAfterRenderObservable = new tV.b, this.onBeforeRenderingManagerRenderObservable = new tV.b, this.onAfterRenderingManagerRenderObservable = new tV.b, this.onInitRenderingObservable = new tV.b, this.onFinishRenderingObservable = new tV.b, this.onFastPathRenderObservable = new tV.b, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new kV.f(256), this._activeBoundingBoxes = new kV.f(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = VV, this._scene = XV, this._engine = this._scene.QL(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...PV
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new ZV.c(XV), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const VV of this._scene.lights) VV.getTypeID() === LV.c.LIGHTTYPEID_CLUSTERED_CONTAINER && VV.isSupported && VV._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let VV = 0; VV < this.options.numPasses; ++VV) this._engine.releaseRenderPassId(this._renderPassIds[VV]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let VV = 0; VV < this.options.numPasses; ++VV) this._renderPassIds[VV] = this._engine.createRenderPassId(`${this.name}#${VV}`)
      }
      _createSceneUBO(VV, XV) {
        const PV = this._scene.QL(),
          tV = new jV.e(PV, void 0, XV, VV, void 0, !1);
        return tV.addUniform("viewProjection", 16), XV && tV.addUniform("viewProjectionR", 16), tV.addUniform("view", 16), tV.addUniform("projection", 16), tV.addUniform("vEyePosition", 4), tV.addUniform("inverseProjection", 16), tV
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const VV = this._engine._currentRenderTarget,
          XV = !(!VV || !VV.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const VV = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${VV} for ${this.name}`, XV)), this._sceneUBOIsMultiview.push(XV)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== XV && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, XV), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = XV);
        const PV = this._sceneUBOs[this._currentSceneUBOIndex++];
        return PV.unbindEffect(), PV
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(VV) {
        this._refreshRate = VV, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(VV, XV) {
        this.prepareRenderList(), this.initRender(VV, XV);
        const PV = this._checkReadiness();
        return this.finishRender(), PV
      }
      prepareRenderList() {
        const VV = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let XV = 0; XV < this._waitingRenderList.length; XV++) {
              const PV = this._waitingRenderList[XV],
                tV = VV.getMeshById(PV);
              tV && this.renderList.push(tV)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const VV = this._scene.meshes;
          for (let XV = 0; XV < VV.length; XV++) {
            const PV = VV[XV];
            this.renderListPredicate(PV) && this.renderList.push(PV)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(VV, XV) {
        const PV = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), PV && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(PV.getViewMatrix(), PV.getProjectionMatrix(!0)), this._scene._activeCamera = PV, this._engine.setViewport(PV.rigParent ? PV.rigParent.viewport : PV.viewport, VV, XV)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const VV = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (VV.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), VV._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== VV.activeCamera && VV.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), VV.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[VV], this.onBeforeRenderObservable.notifyObservers(VV);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(VV);
        else {
          const XV = this._prepareRenderingManager(VV),
            PV = this._scene.getOutlineRenderer?.(),
            tV = PV?.enabled;
          PV && (PV.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(VV), this._renderingManager.render(this.customRenderFunction, XV, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(VV), PV && (PV.enabled = tV)
        }
        XV || this.onAfterRenderObservable.notifyObservers(VV), this._engine.currentRenderPassId = PV
      }
      _checkReadiness() {
        const VV = this._scene,
          XV = this._engine.currentRenderPassId;
        let PV = !0;
        VV.getViewMatrix() || VV.updateTransformMatrix();
        const tV = this.options.numPasses;
        for (let pV = 0; pV < tV && PV; pV++) {
          const XV = this.renderList ? this.renderList : VV.frameGraph ? VV.meshes : VV.getActiveMeshes().data,
            fV = this.renderList || VV.frameGraph ? XV.length : VV.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[pV], this.onBeforeRenderObservable.notifyObservers(pV);
          let IV = null,
            SV = fV;
          this.getCustomRenderList && (IV = this.getCustomRenderList(pV, XV, fV), IV && (SV = IV.length)), IV || (IV = XV), this.options.doNotChangeAspectRatio || VV.updateTransformMatrix(!0);
          for (let VV = 0; VV < SV && PV; ++VV) {
            const XV = IV[VV];
            if (!XV.isEnabled() || XV.isBlocked || !XV.isVisible || !XV.YF) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(XV, this.refreshRate, !0)) {
                PV = !1;
                continue
              }
            } else if (!XV.isReady(!0)) {
              PV = !1;
              continue
            }
            let tV = XV._edgesRenderer,
              pV = XV.hasThinInstances;
            if (XV.mJ) {
              const VV = XV.RgV;
              VV.edgesShareWithInstances && VV._edgesRenderer?.isEnabled && (tV = VV._edgesRenderer, pV = !0)
            } else XV.NgV && XV.edgesShareWithInstances && (pV = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && tV?.isEnabled && (tV.isReady(pV) || (PV = !1))
          }
          if (this.renderParticles && VV.particlesEnabled) {
            const XV = this.particleSystemList || VV.uF;
            for (const VV of XV) VV.isReady() || (PV = !1)
          }
          if (this.renderSprites && VV.spritesEnabled) {
            const XV = this.spriteManagerList || VV.spriteManagers;
            if (XV)
              for (const tV of XV) VV.activeCamera && 0 === (tV.layerMask & VV.activeCamera.layerMask) || tV.isReady && !tV.isReady() && (PV = !1)
          }
          this.onAfterRenderObservable.notifyObservers(pV), tV > 1 && (VV.incrementRenderId(), VV.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = XV, PV
      }
      _prepareRenderingManager() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = this._scene;
        let tV, pV, fV = null;
        const IV = this.renderList ? this.renderList : PV.frameGraph ? PV.meshes : PV.getActiveMeshes().data,
          SV = this.renderList || PV.frameGraph ? IV.length : PV.getActiveMeshes().length;
        if (this.getCustomRenderList && (fV = this.getCustomRenderList(VV, IV, SV)), fV) tV = fV.length, pV = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !XV && !this._engine.isWebGPU) return IV;
          this._defaultRenderListPrepared = !0, fV = IV, tV = SV, pV = !this.renderList || this.forceLayerMaskCheck
        }
        const gV = PV.activeCamera,
          jV = this.cameraForLOD ?? gV,
          ZV = PV.getBoundingBoxRenderer?.();
        if (PV._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && ZV) {
            ZV.reset();
            for (let VV = 0; VV < this._activeBoundingBoxes.length; VV++) {
              const XV = this._activeBoundingBoxes.data[VV];
              ZV.renderList.push(XV)
            }
          }
          return fV
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), ZV && ZV.reset(), this.renderMeshes) {
          const VV = PV.getRenderId(),
            XV = PV.getFrameId();
          for (let IV = 0; IV < tV; IV++) {
            const tV = fV[IV];
            if (tV && !tV.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(tV, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!tV.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let fV, IV;
              if (jV) {
                const VV = tV._internalAbstractMeshDataInfo._currentLOD.get(jV);
                VV && VV[1] === XV ? fV = VV[0] : (fV = PV.customLODSelector ? PV.customLODSelector(tV, jV) : tV.getLOD(jV), VV ? (VV[0] = fV, VV[1] = XV) : tV._internalAbstractMeshDataInfo._currentLOD.set(jV, [fV, XV]))
              } else fV = tV;
              if (!fV) continue;
              if (fV !== tV && 0 !== fV.billboardMode && fV.computeWorldMatrix(), fV._preActivateForIntermediateRendering(VV), IV = !(!pV || !gV) && 0 === (tV.layerMask & gV.layerMask), tV.isEnabled() && tV.isVisible && tV.YF && !IV) {
                if (this._activeMeshes.push(tV), fV._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, fV !== tV && fV._activate(VV, !0), this.enableBoundingBoxRendering && ZV && ZV._preActiveMesh(tV), tV._activate(VV, !0) && tV.YF.length) {
                  tV.mJ ? tV._internalAbstractMeshDataInfo._actAsRegularMesh && (fV = tV) : fV._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, fV._internalAbstractMeshDataInfo._isActiveIntermediate = !0, PV._prepareSkeleton(fV);
                  for (let VV = 0; VV < fV.YF.length; VV++) {
                    const XV = fV.YF[VV];
                    this.enableBoundingBoxRendering && ZV && ZV._evaluateSubMesh(tV, XV), this._renderingManager.dispatch(XV, fV)
                  }
                }
                tV._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && ZV && XV)
          for (let cV = 0; cV < ZV.renderList.length; cV++) {
            const VV = ZV.renderList.data[cV];
            this._activeBoundingBoxes.push(VV)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const VV = this.particleSystemList || PV.uF;
          for (let XV = 0; XV < VV.length; XV++) {
            const PV = VV[XV],
              tV = PV.emitter;
            PV.isStarted() && tV && (!tV.position || tV.isEnabled()) && this._renderingManager.dispatchParticles(PV)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return fV
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(VV, XV, PV, tV)
      }
      setRenderingAutoClearDepthStencil(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(VV, XV, PV, tV), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const VV = new TV(this.name, this._scene, this.options);
        return this.renderList && (VV.renderList = this.renderList.slice(0)), VV
      }
      dispose() {
        const VV = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          XV = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let PV = 0; PV < XV; PV++) {
          const XV = VV[PV];
          XV && void 0 !== XV.getMaterialForRenderPass(this.renderPassId) && XV.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const PV of this._sceneUBOs) PV.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === TV.REFRESHRATE_RENDER_ONCE && (this.refreshRate = TV.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    TV.REFRESHRATE_RENDER_ONCE = 0, TV.REFRESHRATE_RENDER_ONEVERYFRAME = 1, TV.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var wV = PV(43221);
    class nV extends fV.g {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(VV) {
        this._objectRenderer.renderListPredicate = VV
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(VV) {
        this._objectRenderer.renderList = VV
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(VV) {
        this._objectRenderer.particleSystemList = VV
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(VV) {
        this._objectRenderer.getCustomRenderList = VV
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(VV) {
        this._objectRenderer.renderParticles = VV
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(VV) {
        this._objectRenderer.renderSprites = VV
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(VV) {
        this._objectRenderer.enableBoundingBoxRendering = VV
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(VV) {
        this._objectRenderer.enableOutlineRendering = VV
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(VV) {
        this._objectRenderer.forceLayerMaskCheck = VV
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(VV) {
        this._objectRenderer.activeCamera = VV
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(VV) {
        this._objectRenderer.cameraForLOD = VV
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(VV) {
        this._objectRenderer.disableImageProcessing = VV
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(VV) {
        this._objectRenderer.customIsReadyFunction = VV
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(VV) {
        this._objectRenderer.customRenderFunction = VV
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(VV) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(VV)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(VV) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(VV)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(VV) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(VV)
      }
      set onClear(VV) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(VV)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(VV) {
        this._objectRenderer._waitingRenderList = VV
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
      setMaterialForRendering(VV, XV) {
        this._objectRenderer.setMaterialForRendering(VV, XV)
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
      set boundingBoxSize(VV) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(VV)) return;
        this._boundingBoxSize = VV;
        const XV = this.xJ();
        XV && XV.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(VV, XV, PV) {
        let IV, SV, jV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ZV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          cV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          kV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : fV.g.TRILINEAR_SAMPLINGMODE,
          LV = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          wV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          nV = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          eV = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          sV = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          YV = arguments.length > 13 ? arguments[13] : void 0,
          UV = arguments.length > 14 ? arguments[14] : void 0,
          CV = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          lV = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          EV = !0,
          OV = !1;
        if ("object" === typeof jV) {
          const VV = jV;
          jV = !!VV.generateMipMaps, ZV = VV.doNotChangeAspectRatio ?? !0, cV = VV.type ?? 0, bV = !!VV.isCube, kV = VV.samplingMode ?? fV.g.TRILINEAR_SAMPLINGMODE, LV = VV.generateDepthBuffer ?? !0, wV = !!VV.generateStencilBuffer, nV = !!VV.isMulti, eV = VV.format ?? 5, sV = !!VV.delayAllocation, YV = VV.samples, UV = VV.creationFlags, CV = !!VV.noColorAttachment, lV = !!VV.useSRGBBuffer, IV = VV.colorAttachment, EV = VV.gammaSpace ?? EV, SV = VV.existingObjectRenderer, OV = !!VV.enableClusteredLights
        }
        if (super(null, PV, !jV, void 0, kV, void 0, void 0, void 0, void 0, eV), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new tV.b, this.onAfterUnbindObservable = new tV.b, this.onClearObservable = new tV.b, this.onResizeObservable = new tV.b, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = pV.o.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(PV = this.xJ())) return;
        const FV = this.xJ().QL();
        this._gammaSpace = EV, this._coordinatesMode = fV.g.PROJECTION_MODE, this.name = VV, this.isRenderTarget = !0, this._initialSizeParameter = XV, this._dontDisposeObjectRenderer = !!SV, this._processSizeParameter(XV), this._objectRenderer = SV ?? new TV(VV, PV, {
          numPasses: bV ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: ZV,
          enableClusteredLights: OV
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const VV = this._scene;
          if (!this._disableEngineStages)
            for (const XV of VV._beforeRenderTargetClearStage) XV.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(FV) : this.skipInitialClear || FV.clear(this.clearColor ?? VV.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || VV.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const XV of VV._beforeRenderTargetDrawStage) XV.action(this, this._currentFaceIndex, this._currentLayer);
          FV._debugPushGroup && FV._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (FV._debugPopGroup && FV._debugPopGroup(), !this._disableEngineStages)
            for (const XV of this._scene._afterRenderTargetDrawStage) XV.action(this, this._currentFaceIndex, this._currentLayer);
          const VV = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const XV of this._scene._afterRenderTargetPostProcessStage) XV.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = VV), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), FV) : gV.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(FV) : this.skipInitialClear || FV.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = FV.onResizeObservable.add((() => {})), this._generateMipMaps = !!jV, this._doNotChangeAspectRatio = ZV, nV || (this._renderTargetOptions = {
          generateMipMaps: jV,
          type: cV,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: LV,
          generateStencilBuffer: wV,
          samples: YV,
          creationFlags: UV,
          noColorAttachment: CV,
          useSRGBBuffer: lV,
          colorAttachment: IV,
          label: this.name
        }, this.samplingMode === fV.g.NEAREST_SAMPLINGMODE && (this.wrapU = fV.g.CLAMP_ADDRESSMODE, this.wrapV = fV.g.CLAMP_ADDRESSMODE), sV || (bV ? (this._renderTarget = PV.QL().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = fV.g.INVCUBIC_MODE, this._textureMatrix = pV.b.Identity()) : this._renderTarget = PV.QL().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== YV && (this.samples = YV)))
      }
      createDepthStencilTexture() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          fV = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(VV, XV, PV, tV, pV, fV)
      }
      _processSizeParameter(VV) {
        if (VV.ratio) {
          this._sizeRatio = VV.ratio;
          const XV = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(XV.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(XV.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = VV
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(VV) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(VV))
      }
      addPostProcess(VV) {
        if (!this._postProcessManager) {
          const VV = this.xJ();
          if (!VV) return;
          this._postProcessManager = new IV.d(VV), this._postProcesses = new Array
        }
        this._postProcesses.push(VV), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (VV)
            for (const VV of this._postProcesses) VV.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(VV) {
        if (!this._postProcesses) return;
        const XV = this._postProcesses.indexOf(VV); - 1 !== XV && (this._postProcesses.splice(XV, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(VV) {
        this._objectRenderer.refreshRate = VV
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
        const VV = this._size.layers;
        if (VV) return VV;
        const XV = this._size.depth;
        return XV || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(VV) {
        const XV = Math.max(1, this.getRenderSize() * VV);
        this.resize(XV)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(VV) {
        const XV = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const PV = this.xJ();
        PV && (this._processSizeParameter(VV), this._renderTarget = XV ? PV.QL().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : PV.QL().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(VV, XV)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => PV(55584))).then((VV => this._dumpTools = VV))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const VV = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), VV
      }
      _render() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = this.xJ();
        if (!PV) return;
        void 0 !== this.useCameraPostProcesses && (VV = this.useCameraPostProcesses);
        const tV = PV.QL();
        if (tV._debugPushGroup && tV._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let pV = 0; pV < 6; pV++) this._renderToTarget(pV, VV, XV), PV.incrementRenderId(), PV.resetCachedMaterial();
          else this._renderToTarget(0, VV, XV);
        else
          for (let pV = 0; pV < this.getRenderLayers(); pV++) this._renderToTarget(0, VV, XV, pV), PV.incrementRenderId(), PV.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), tV._debugPopGroup && tV._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(VV, XV) {
        const PV = VV * XV,
          tV = (0, SV.j)(PV + 16384 / (128 + PV));
        return Math.min((0, SV.b)(VV), tV)
      }
      _bindFrameBuffer() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const PV = this.xJ();
        if (!PV) return;
        const tV = PV.QL();
        this._renderTarget && tV.bindFramebuffer(this._renderTarget, this.isCube ? VV : void 0, void 0, void 0, this.ignoreCameraViewport, 0, XV)
      }
      _unbindFrameBuffer(VV, XV) {
        this._renderTarget && VV.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(XV)
        }))
      }
      _prepareFrame(VV, XV, PV, tV) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(XV, PV) : tV && VV.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(XV, PV)
      }
      _renderToTarget(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const pV = this.xJ();
        if (!pV) return;
        const fV = pV.QL();
        this._currentFaceIndex = VV, this._currentLayer = tV, this._currentUseCameraPostProcess = XV, this._currentDumpForDebug = PV, this._prepareFrame(pV, VV, tV, XV), this._objectRenderer.render(VV + tV, !0), this._unbindFrameBuffer(fV, VV), this._texture && this.isCube && 5 === VV && fV.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(VV, XV, PV, tV)
      }
      setRenderingAutoClearDepthStencil(VV, XV) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(VV, XV)
      }
      clone() {
        const VV = this.getSize(),
          XV = new nV(this.name, VV, this.xJ(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return XV.hasAlpha = this.hasAlpha, XV.level = this.level, XV.coordinatesMode = this.coordinatesMode, this.renderList && (XV.renderList = this.renderList.slice(0)), XV
      }
      serialize() {
        if (!this.name) return null;
        const VV = super.serialize();
        if (VV.renderTargetSize = this.getRenderSize(), VV.renderList = [], this.renderList)
          for (let XV = 0; XV < this.renderList.length; XV++) VV.renderList.push(this.renderList[XV].id);
        return VV
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.xJ().QL().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const VV = this.xJ();
        if (!VV) return;
        let XV = VV.customRenderTargets.indexOf(this);
        XV >= 0 && VV.customRenderTargets.splice(XV, 1);
        for (const PV of VV.cameras) XV = PV.customRenderTargets.indexOf(this), XV >= 0 && PV.customRenderTargets.splice(XV, 1);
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
    nV.REFRESHRATE_RENDER_ONCE = TV.REFRESHRATE_RENDER_ONCE, nV.REFRESHRATE_RENDER_ONEVERYFRAME = TV.REFRESHRATE_RENDER_ONEVERYFRAME, nV.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = TV.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(nV.prototype, "noPrePassRenderer") || Object.defineProperty(nV.prototype, "noPrePassRenderer", (0, wV.g)("RenderTargetTexture", "noPrePassRenderer"))
  },
  55555: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      g: () => ZV
    });
    var tV = PV(43483),
      pV = PV(40991),
      fV = PV(39997),
      IV = PV(43181),
      SV = PV(43645);
    const gV = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class jV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gV;
        this._fullscreenViewport = new pV.b(0, 0, 1, 1);
        const PV = XV.positions ?? gV.positions,
          fV = XV.indices ?? gV.indices;
        this.engine = VV, this._vertexBuffers = {
          [tV.k.PositionKind]: new tV.k(VV, PV, tV.k.PositionKind, !1, !1, 2)
        }, this._indexBuffer = VV.createIndexBuffer(fV), this._indexBufferLength = fV.length, this._onContextRestoredObserver = VV.BL.add((() => {
          this._indexBuffer = VV.createIndexBuffer(fV);
          for (const VV in this._vertexBuffers) {
            this._vertexBuffers[VV]._rebuild()
          }
        }))
      }
      setViewport() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(VV)
      }
      bindBuffers(VV) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, VV)
      }
      applyEffectWrapper(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = XV, this.engine.stencilState.stencilTest = PV, this.engine.enableEffect(VV.drawWrapper), this.bindBuffers(VV.effect), VV.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(VV) {
        return void 0 !== VV.renderTarget
      }
      render(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!VV.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const PV = null === XV ? null : this._isRenderTargetTexture(XV) ? XV.renderTarget : XV;
        PV && this.engine.bindFramebuffer(PV), this.applyEffectWrapper(VV), this.draw(), PV && this.engine.unBindFramebuffer(PV), this.restoreStates()
      }
      dispose() {
        const VV = this._vertexBuffers[tV.k.PositionKind];
        VV && (VV.dispose(), delete this._vertexBuffers[tV.k.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.BL.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class ZV {
      static RegisterShaderCodeProcessing(VV, XV) {
        XV ? ZV._CustomShaderCodeProcessing[VV ?? ""] = XV : delete ZV._CustomShaderCodeProcessing[VV ?? ""]
      }
      static _GetShaderCodeProcessing(VV) {
        return ZV._CustomShaderCodeProcessing[VV] ?? ZV._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(VV) {
        this.options.name = VV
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
      set effect(VV) {
        this._drawWrapper.effect = VV
      }
      constructor(VV) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new fV.b(void 0, !0), this.onApplyObservable = new fV.b, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...VV,
          name: VV.name || "effectWrapper",
          engine: VV.engine,
          uniforms: VV.uniforms || VV.uniformNames || [],
          uniformNames: void 0,
          samplers: VV.samplers || VV.samplerNames || [],
          samplerNames: void 0,
          attributeNames: VV.attributeNames || ["position"],
          uniformBuffers: VV.uniformBuffers || [],
          defines: VV.defines || "",
          useShaderStore: VV.useShaderStore || !1,
          vertexUrl: VV.vertexUrl || VV.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: VV.fragmentShader || "pass",
          indexParameters: VV.indexParameters,
          blockCompilation: VV.blockCompilation || !1,
          shaderLanguage: VV.shaderLanguage || 0,
          onCompiled: VV.onCompiled || void 0,
          extraInitializations: VV.extraInitializations || void 0,
          extraInitializationsAsync: VV.extraInitializationsAsync || void 0,
          useAsPostProcess: VV.useAsPostProcess ?? !1,
          allowEmptySourceTexture: VV.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), VV.vertexUrl || VV.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.BL.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new SV.e(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const XV = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, XV, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tV = arguments.length > 2 ? arguments[2] : void 0,
          pV = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, pV && this._importPromises.push(...pV);
        const fV = this.options.engine.isWebGPU && !ZV.ForceGLSL;
        this._gatherImports(fV, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(fV && this._webGPUReady ? PV.e(699).then((() => PV(66004))) : PV.e(689).then((() => PV(65867)))), void 0 !== tV && tV(fV, this._importPromises), fV && this._webGPUReady && (this.options.shaderLanguage = 1), VV || this.updateEffect(XV)
      }
      updateEffect() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tV = arguments.length > 3 ? arguments[3] : void 0,
          pV = arguments.length > 4 ? arguments[4] : void 0,
          fV = arguments.length > 5 ? arguments[5] : void 0,
          SV = arguments.length > 6 ? arguments[6] : void 0,
          gV = arguments.length > 7 ? arguments[7] : void 0;
        const jV = ZV._GetShaderCodeProcessing(this.name);
        if (jV?.defineCustomBindings) {
          const tV = XV?.slice() ?? [];
          tV.push(...this.options.uniforms);
          const pV = PV?.slice() ?? [];
          pV.push(...this.options.samplers), VV = jV.defineCustomBindings(this.name, VV, tV, pV), XV = tV, PV = pV
        }
        this.options.defines = VV || "";
        const cV = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let bV;
        bV = this.options.extraInitializationsAsync ? async () => {
          await (cV?.()), await this.options.extraInitializationsAsync()
        }: cV, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: SV ?? this._shaderPath.vertex,
          fragment: gV ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: XV || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: PV || this.options.samplers,
          defines: null !== VV ? VV : "",
          fallbacks: null,
          onCompiled: pV ?? this.options.onCompiled,
          onError: fV ?? null,
          indexParameters: tV || this.options.indexParameters,
          processCodeAfterIncludes: jV?.processCodeAfterIncludes ? (VV, XV) => jV.processCodeAfterIncludes(this.name, VV, XV) : null,
          processFinalCode: jV?.processFinalCode ? (VV, XV) => jV.processFinalCode(this.name, VV, XV) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: bV
        }, this.options.engine) : this._drawWrapper.effect = new IV.c(this._shaderPath, this.options.attributeNames, XV || this.options.uniforms, PV || this.options.samplerNames, this.options.engine, VV, void 0, pV || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, bV), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !VV && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), ZV._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.QL().BL.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    ZV.ForceGLSL = !1, ZV._CustomShaderCodeProcessing = {}
  },
  55584: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      Dispose: () => eV,
      DumpData: () => nV,
      DumpDataAsync: () => wV,
      DumpFramebuffer: () => TV,
      DumpTools: () => sV,
      EncodeImageAsync: () => LV,
      RegisterDumpTools: () => UV
    });
    var tV = PV(43335),
      pV = PV(55555),
      fV = PV(43439),
      IV = PV(40003),
      SV = PV(39991),
      gV = PV(41666),
      jV = PV(43399),
      ZV = PV(43343);
    let cV = null;
    async function bV() {
      return cV || (cV = async function() {
        const VV = SV.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        VV instanceof OffscreenCanvas && gV.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: XV
        } = await Promise.resolve().then((() => PV(43178)));
        if (!XV.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const tV = new XV(VV, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        SV.c.Instances.pop(), SV.c.OnEnginesDisposedObservable.add((VV => {
          tV && VV !== tV && !tV.WK && 0 === SV.c.Instances.length && eV()
        })), tV.getCaps().parallelShaderCompile = void 0;
        const fV = new pV.d(tV),
          {
            passPixelShader: IV
          } = await PV.e(707).then((() => PV(66061))),
          jV = new pV.g({
            engine: tV,
            name: IV.name,
            fragmentShader: IV.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: VV,
          dumpEngine: {
            engine: tV,
            renderer: fV,
            wrapper: jV
          }
        }
      }()), await cV
    }
    let kV = (() => {
      var VV;
      let XV, PV = [];
      return VV = class {
        static async EncodeImageAsync(VV, XV, PV, tV, pV, IV) {
          const SV = await bV(),
            gV = SV.dumpEngine;
          gV.engine.setSize(XV, PV, !0);
          const jV = gV.engine.createRawTexture(VV, XV, PV, 5, !1, !pV, 1);
          return gV.renderer.setViewport(), gV.renderer.applyEffectWrapper(gV.wrapper), gV.wrapper.effect._bindTexture("textureSampler", jV), gV.renderer.draw(), jV.dispose(), await new Promise(((VV, XV) => {
            fV.i.ToBlob(SV.canvas, (PV => {
              PV ? VV(PV) : XV(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), tV, IV)
          }))
        }
      }, (() => {
        const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [ZV.j], (0, tV.j)(VV, null, XV, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: VV => "EncodeImageAsync" in VV,
            get: VV => VV.EncodeImageAsync
          },
          metadata: pV
        }, null, PV), pV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pV
        }), (0, tV.k)(VV, PV)
      })(), VV
    })();
    const LV = kV.EncodeImageAsync;
    async function TV(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        fV = arguments.length > 5 ? arguments[5] : void 0,
        IV = arguments.length > 6 ? arguments[6] : void 0;
      const SV = await PV.readPixels(0, 0, VV, XV);
      nV(VV, XV, new Uint8Array(SV.buffer), tV, pV, fV, !0, void 0, IV)
    }
    async function wV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        pV = arguments.length > 4 ? arguments[4] : void 0,
        SV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        ZV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        cV = arguments.length > 7 ? arguments[7] : void 0;
      if (PV instanceof Float32Array) {
        const VV = new Uint8Array(PV.length);
        let XV = PV.length;
        for (; XV--;) {
          const tV = PV[XV];
          VV[XV] = Math.round(255 * (0, IV.Clamp)(tV))
        }
        PV = VV
      }
      const bV = await kV.EncodeImageAsync(PV, VV, XV, tV, SV, cV);
      void 0 !== pV && fV.i.DownloadBlob(bV, pV), bV.type !== tV && gV.d.Warn(`DumpData: The requested mimeType '${tV}' is not supported. The result has mimeType '${bV.type}' instead.`);
      const LV = await bV.arrayBuffer();
      return ZV ? LV : `data:${tV};base64,${(0,jV.g)(LV)}`
    }

    function nV(VV, XV, PV, tV) {
      let pV = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== pV || tV || (pV = ""), wV(VV, XV, PV, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", pV, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((VV => {
        tV && tV(VV)
      }))
    }

    function eV() {
      cV && (cV?.then((VV => {
        VV.canvas instanceof HTMLCanvasElement && VV.canvas.remove(), VV.dumpEngine && (VV.dumpEngine.engine.dispose(), VV.dumpEngine.renderer.dispose(), VV.dumpEngine.wrapper.dispose())
      })), cV = null)
    }
    const sV = {
      DumpData: nV,
      DumpDataAsync: wV,
      DumpFramebuffer: TV,
      Dispose: eV
    };
    let YV = !1;

    function UV() {
      if (YV) return;
      YV = !0;
      fV.i.DumpData = nV, fV.i.DumpDataAsync = wV, fV.i.DumpFramebuffer = TV
    }
  },
  55567: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => kV,
      f: () => LV,
      i: () => TV
    });
    var tV = PV(43789),
      pV = PV(55569),
      fV = PV(43335),
      IV = PV(55549),
      SV = PV(43358),
      gV = PV(55578),
      jV = PV(43343);
    class ZV extends IV.b {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(VV, XV) {
        let PV = arguments.length > 4 ? arguments[4] : void 0;
        const tV = {
          size: "number" === typeof XV ? XV : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: PV,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...XV
        };
        super(VV, gV.f.FragmentUrl, {
          effectWrapper: "number" !== typeof XV && XV.effectWrapper ? void 0 : new gV.f(VV, PV, tV),
          ...tV
        })
      }
      static _Parse(VV, XV, PV, tV) {
        return SV.b.Parse((() => new ZV(VV.name, VV.options, XV, VV.renderTargetSamplingMode, VV._engine, VV.reusable)), VV, PV, tV)
      }
    }(() => {
      var VV;
      let XV, PV = IV.b,
        tV = [];
      VV = class extends PV {
        get face() {
          return this._effectWrapper.face
        }
        set face(VV) {
          this._effectWrapper.face = VV
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(VV, XV) {
          let PV = arguments.length > 4 ? arguments[4] : void 0;
          const pV = {
            size: "number" === typeof XV ? XV : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: PV,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...XV
          };
          super(VV, gV.f.FragmentUrl, {
            effectWrapper: "number" !== typeof XV && XV.effectWrapper ? void 0 : new gV.d(VV, PV, pV),
            ...pV
          }), (0, fV.k)(this, tV)
        }
        static _Parse(XV, PV, tV, pV) {
          return SV.b.Parse((() => new VV(XV.name, XV.options, PV, XV.renderTargetSamplingMode, XV._engine, XV.reusable)), XV, tV, pV)
        }
      }, (() => {
        const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(PV[Symbol.metadata] ?? null) : void 0;
        XV = [(0, jV.K)()], (0, fV.j)(VV, null, XV, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: VV => "face" in VV,
            get: VV => VV.face
          },
          metadata: pV
        }, null, tV), pV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pV
        })
      })()
    })();
    var cV = PV(40003),
      bV = PV(43410);

    function kV(VV, XV, PV, tV, pV, fV, SV, gV) {
      const jV = XV.QL();
      return XV.isReady = !1, pV = pV ?? XV.samplingMode, tV = tV ?? XV.type, fV = fV ?? XV.format, SV = SV ?? XV.width, gV = gV ?? XV.height, -1 === tV && (tV = 0), new Promise((ZV => {
        const cV = new IV.b("postprocess", VV, null, null, 1, null, pV, jV, !1, void 0, tV, void 0, null, !1, fV);
        cV.externalTextureSamplerBinding = !0;
        const bV = jV.createRenderTargetTexture({
          width: SV,
          height: gV
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: pV,
          type: tV,
          format: fV
        });
        cV.onEffectCreatedObservable.addOnce((VV => {
          VV.executeWhenCompiled((() => {
            cV.onApply = VV => {
              VV._bindTexture("textureSampler", XV), VV.setFloat2("scale", 1, 1)
            }, PV.postProcessManager.directRender([cV], bV, !0), jV.restoreDefaultFramebuffer(), jV._releaseTexture(XV), cV && cV.dispose(), bV._swapAndDie(XV), XV.type = tV, XV.format = 5, XV.isReady = !0, ZV(XV)
          }))
        }))
      }))
    }
    async function LV(VV, XV, fV) {
      let SV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        gV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        jV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        ZV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(VV) {
        if (VV.isReady()) return;
        if (VV.loadingError) throw new Error(VV.errorObject?.message || `Texture ${VV.name} errored while loading.`);
        const XV = VV.onLoadObservable;
        if (XV) return await new Promise((VV => XV.addOnce((() => VV()))));
        const PV = VV._texture?.onLoadedObservable;
        if (PV) return await new Promise((VV => PV.addOnce((() => VV()))));
        throw new Error(`Cannot determine readiness of texture ${VV.name}.`)
      }(VV);
      const bV = VV.getInternalTexture(),
        kV = VV.is3D || !!bV?.is3D,
        {
          width: LV,
          height: TV
        } = VV.getSize(),
        wV = XV ?? LV,
        nV = fV ?? TV;
      if (jV || kV || function(VV) {
          switch (VV) {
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
        }(VV.textureFormat) || wV !== LV || nV !== TV) {
        if (VV.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${jV?"RTT":"compression"} is not supported.`);
        return await async function(VV, XV, fV, SV, gV) {
          let jV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const ZV = VV.xJ(),
            cV = ZV.QL(),
            bV = VV.getInternalTexture(),
            kV = VV.is3D || !!bV?.is3D;
          let LV;
          if (cV.isWebGPU ? kV ? await PV.e(703).then((() => PV(66037))) : VV.isCube ? await PV.e(704).then((() => PV(66044))) : await PV.e(705).then((() => PV(66047))) : kV ? await PV.e(700).then((() => PV(66019))) : VV.isCube ? await PV.e(701).then((() => PV(66026))) : await PV.e(702).then((() => PV(66034))), kV) LV = new IV.b("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: tV.g.NEAREST_NEAREST_MIPNEAREST,
            engine: cV,
            shaderLanguage: cV.isWebGPU ? 1 : 0
          });
          else if (VV.isCube) {
            const VV = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            LV = new IV.b("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: tV.g.NEAREST_NEAREST_MIPNEAREST,
              engine: cV,
              defines: VV[SV],
              shaderLanguage: cV.isWebGPU ? 1 : 0
            })
          } else LV = new IV.b("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: tV.g.NEAREST_NEAREST_MIPNEAREST,
            engine: cV,
            shaderLanguage: cV.isWebGPU ? 1 : 0
          });
          await new Promise((VV => {
            LV.onEffectCreatedObservable.addOnce((XV => {
              XV.executeWhenCompiled((() => {
                VV(0)
              }))
            }))
          }));
          const TV = new pV.e("temp", {
            width: XV,
            height: fV
          }, ZV, !1);
          LV.onApply = function(XV) {
            XV.setTexture("textureSampler", VV), XV.setFloat("lod", gV), XV.setInt("gamma", VV.gammaSpace ? 1 : 0), kV && XV.setFloat("slice", jV)
          };
          try {
            if (TV.renderTarget && bV) {
              const PV = bV.samplingMode;
              0 !== gV ? VV.updateSamplingMode(tV.g.NEAREST_NEAREST_MIPNEAREST) : VV.updateSamplingMode(tV.g.NEAREST_NEAREST), ZV.postProcessManager.directRender([LV], TV.renderTarget, !0), VV.updateSamplingMode(PV);
              const pV = await cV.readPixels(0, 0, XV, fV),
                IV = new Uint8Array(pV.buffer, pV.byteOffset, pV.byteLength);
              return cV.unBindFramebuffer(TV.renderTarget), IV
            }
            throw Error("Render to texture failed.")
          } finally {
            TV.dispose(), LV.dispose()
          }
        }(VV, wV, nV, SV, gV, ZV)
      }
      let eV = await VV.readPixels(SV, gV);
      if (!eV) throw new Error(`Failed to read pixels from texture ${VV.name}.`);
      if (eV instanceof Float32Array) {
        const VV = new Uint8Array(eV.length);
        let XV = eV.length;
        for (; XV--;) {
          const PV = eV[XV];
          VV[XV] = Math.round(255 * (0, cV.Clamp)(PV))
        }
        eV = VV
      }
      const sV = wV * nV,
        YV = 4 * sV;
      if (eV.length !== YV) {
        const VV = 0 === sV ? 0 : eV.length / sV;
        if (1 === VV || 2 === VV || 3 === VV) {
          const XV = new Uint8Array(YV);
          for (let PV = 0, tV = 0, pV = 0; PV < sV; PV++, pV += 4) {
            const PV = eV[tV++];
            if (1 === VV) {
              XV[pV] = PV, XV[pV + 1] = PV, XV[pV + 2] = PV, XV[pV + 3] = 255;
              continue
            }
            const fV = eV[tV++];
            2 !== VV ? (XV[pV] = PV, XV[pV + 1] = fV, XV[pV + 2] = eV[tV++], XV[pV + 3] = 255) : (XV[pV] = PV, XV[pV + 1] = fV, XV[pV + 2] = 0, XV[pV + 3] = 255)
          }
          return XV
        }
      }
      return eV
    }
    const TV = {
      CreateResizedCopy: function(VV, XV, PV) {
        let fV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const IV = VV.xJ(),
          SV = IV.QL(),
          gV = new pV.e("resized" + VV.name, {
            width: XV,
            height: PV
          }, IV, !VV.noMipmap, !0, VV._texture.type, !1, VV.samplingMode, !1);
        gV.wrapU = VV.wrapU, gV.wrapV = VV.wrapV, gV.uOffset = VV.uOffset, gV.vOffset = VV.vOffset, gV.uScale = VV.uScale, gV.vScale = VV.vScale, gV.uAng = VV.uAng, gV.vAng = VV.vAng, gV.wAng = VV.wAng, gV.coordinatesIndex = VV.coordinatesIndex, gV.level = VV.level, gV.anisotropicFilteringLevel = VV.anisotropicFilteringLevel, gV._texture.isReady = !1, VV.wrapU = tV.g.CLAMP_ADDRESSMODE, VV.wrapV = tV.g.CLAMP_ADDRESSMODE;
        const jV = new ZV("pass", 1, null, fV ? tV.g.BILINEAR_SAMPLINGMODE : tV.g.NEAREST_SAMPLINGMODE, SV, !1, 0);
        return jV.externalTextureSamplerBinding = !0, jV.onEffectCreatedObservable.addOnce((XV => {
          XV.executeWhenCompiled((() => {
            jV.onApply = function(XV) {
              XV.setTexture("textureSampler", VV)
            };
            const XV = gV.renderTarget;
            XV && (IV.postProcessManager.directRender([jV], XV), SV.unBindFramebuffer(XV), gV.disposeFramebufferObjects(), jV.dispose(), gV.getInternalTexture().isReady = !0)
          }))
        })), gV
      },
      ApplyPostProcess: kV,
      ToHalfFloat: bV.m,
      FromHalfFloat: bV.e,
      GetTextureDataAsync: LV
    }
  },
  55549: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => LV
    });
    var tV = PV(43335),
      pV = PV(43448),
      fV = PV(39997),
      IV = PV(39969),
      SV = PV(43181),
      gV = PV(43343),
      jV = PV(43358),
      ZV = PV(40011),
      cV = PV(43238),
      bV = PV(43274),
      kV = PV(55555);
    let LV = (() => {
        var VV;
        let XV, SV, cV, LV, TV, nV, eV, sV, YV, UV, CV, lV, EV, OV, FV, KV, rV = [],
          WV = [],
          dV = [],
          aV = [],
          iV = [],
          zV = [],
          uV = [],
          vV = [],
          DV = [],
          BV = [],
          QV = [],
          oV = [],
          hV = [],
          qV = [],
          GV = [],
          JV = [],
          NV = [],
          RV = [],
          MV = [],
          AV = [],
          yV = [],
          xV = [],
          HV = [],
          mV = [],
          VX = [],
          XX = [],
          PX = [],
          tX = [],
          pX = [];
        return VV = class {
          static get ForceGLSL() {
            return kV.g.ForceGLSL
          }
          static set ForceGLSL(VV) {
            kV.g.ForceGLSL = VV
          }
          static RegisterShaderCodeProcessing(VV, XV) {
            kV.g.RegisterShaderCodeProcessing(VV, XV)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(VV) {
            this._effectWrapper.name = VV
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(VV) {
            this._effectWrapper.alphaMode = VV
          }
          get samples() {
            return this._samples
          }
          set samples(VV) {
            this._samples = Math.min(VV, this._engine.getCaps().maxMSAASamples), this._textures.forEach((VV => {
              VV.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(VV) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), VV && (this._onActivateObserver = this.onActivateObservable.add(VV))
          }
          set onSizeChanged(VV) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(VV)
          }
          set onApply(VV) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(VV)
          }
          set onBeforeRender(VV) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(VV)
          }
          set onAfterRender(VV) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(VV)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(VV) {
            this._forcedOutputTexture = VV
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.YVV
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.IPV(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(XV, PV, SV, gV, jV, ZV) {
            let cV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              bV = arguments.length > 7 ? arguments[7] : void 0,
              LV = arguments.length > 8 ? arguments[8] : void 0,
              TV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              nV = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              eV = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              sV = arguments.length > 12 ? arguments[12] : void 0,
              YV = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              UV = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              CV = arguments.length > 15 ? arguments[15] : void 0,
              lV = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, tV.k)(this, rV), null), this.uniqueId = (0, tV.k)(this, WV, void 0), this.width = ((0, tV.k)(this, dV), (0, tV.k)(this, aV, -1)), this.height = ((0, tV.k)(this, iV), (0, tV.k)(this, zV, -1)), this.nodeMaterialSource = ((0, tV.k)(this, uV), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, tV.k)(this, vV, void 0), this.clearColor = ((0, tV.k)(this, DV), (0, tV.k)(this, BV, void 0)), this.autoClear = ((0, tV.k)(this, QV), (0, tV.k)(this, oV, !0)), this.forceAutoClearInAlphaMode = ((0, tV.k)(this, hV), (0, tV.k)(this, qV, !1)), this.alphaConstants = ((0, tV.k)(this, GV), (0, tV.k)(this, JV, void 0)), this.animations = ((0, tV.k)(this, NV), []), this.enablePixelPerfectMode = (0, tV.k)(this, RV, !1), this.forceFullscreenViewport = ((0, tV.k)(this, MV), (0, tV.k)(this, AV, !0)), this.inspectableCustomProperties = (0, tV.k)(this, yV), this.scaleMode = (0, tV.k)(this, xV, 1), this.alwaysForcePOT = ((0, tV.k)(this, HV), (0, tV.k)(this, mV, !1)), this._samples = ((0, tV.k)(this, VX), (0, tV.k)(this, XX, 1)), this.adaptScaleToCurrentViewport = ((0, tV.k)(this, PX), (0, tV.k)(this, tX, !1)), this.doNotSerialize = ((0, tV.k)(this, pX), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new pV.f(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new IV.n(1, 1), this._texelSize = IV.n.Zero(), this.onActivateObservable = new fV.b, this.onSizeChangedObservable = new fV.b, this.onApplyObservable = new fV.b, this.onBeforeRenderObservable = new fV.b, this.onAfterRenderObservable = new fV.b, this.HJ = new fV.b, wV();
            let EV, OV = 1,
              FV = null;
            if (SV && !Array.isArray(SV)) {
              const VV = SV;
              SV = VV.uniforms ?? null, gV = VV.samplers ?? null, OV = VV.size ?? 1, ZV = VV.camera ?? null, cV = VV.samplingMode ?? 1, bV = VV.engine, LV = VV.reusable, TV = Array.isArray(VV.defines) ? VV.defines.join("\n") : VV.defines ?? null, nV = VV.textureType ?? 0, eV = VV.vertexUrl ?? "postprocess", sV = VV.indexParameters, YV = VV.blockCompilation ?? !1, UV = VV.textureFormat ?? 5, CV = VV.shaderLanguage ?? 0, FV = VV.uniformBuffers ?? null, lV = VV.extraInitializations, EV = VV.effectWrapper
            } else jV && (OV = "number" === typeof jV ? jV : {
              width: jV.width,
              height: jV.height
            });
            if (this._useExistingThinPostProcess = !!EV, this._effectWrapper = EV ?? new kV.g({
                name: XV,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: PV,
                engine: bV || ZV?.xJ().QL(),
                uniforms: SV,
                samplers: gV,
                uniformBuffers: FV,
                defines: TV,
                vertexUrl: eV,
                indexParameters: sV,
                blockCompilation: !0,
                shaderLanguage: CV,
                extraInitializations: void 0
              }), this.name = XV, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != ZV ? (this.YVV = ZV, this._scene = ZV.xJ(), ZV.attachPostProcess(this), this._engine = this._scene.QL(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : bV && (this._engine = bV, this._engine.postProcesses.push(this)), this._options = OV, this.renderTargetSamplingMode = cV || 1, this._reusable = LV || !1, this._textureType = nV, this._textureFormat = UV, this._shaderLanguage = CV || 0, this._samplers = gV || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = PV, this._vertexUrl = eV, this._parameters = SV || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = FV || [], this._indexParameters = sV, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const XV = [];
              this._gatherImports(this._engine.isWebGPU && !VV.ForceGLSL, XV), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(YV, TV, lV, XV)
            }
          }
          _gatherImports() {
            let VV = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? VV.push(Promise.all([PV.e(699).then((() => PV(66004)))])) : VV.push(Promise.all([PV.e(689).then((() => PV(65867)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          QL() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(VV) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = VV, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new pV.f(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              tV = arguments.length > 3 ? arguments[3] : void 0,
              pV = arguments.length > 4 ? arguments[4] : void 0,
              fV = arguments.length > 5 ? arguments[5] : void 0,
              IV = arguments.length > 6 ? arguments[6] : void 0,
              SV = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(VV, XV, PV, tV, pV, fV, IV, SV), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(VV, XV) {
            let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let pV = 0; pV < this._textureCache.length; pV++)
              if (this._textureCache[pV].texture.width === VV.width && this._textureCache[pV].texture.height === VV.height && this._textureCache[pV].postProcessChannel === PV && this._textureCache[pV].texture._generateDepthBuffer === XV.generateDepthBuffer && this._textureCache[pV].texture.samples === XV.samples) return this._textureCache[pV].texture;
            const tV = this._engine.createRenderTargetTexture(VV, XV);
            return this._textureCache.push({
              texture: tV,
              postProcessChannel: PV,
              lastUsedRenderId: -1
            }), tV
          }
          _flushTextureCache() {
            const VV = this._renderId;
            for (let XV = this._textureCache.length - 1; XV >= 0; XV--)
              if (VV - this._textureCache[XV].lastUsedRenderId > 100) {
                let VV = !1;
                for (let PV = 0; PV < this._textures.length; PV++)
                  if (this._textures.data[PV] === this._textureCache[XV].texture) {
                    VV = !0;
                    break
                  } VV || (this._textureCache[XV].texture.dispose(), this._textureCache.splice(XV, 1))
              }
          }
          resize(VV, XV) {
            let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = VV, this.height = XV;
            let fV = null;
            if (PV)
              for (let gV = 0; gV < PV._postProcesses.length; gV++)
                if (null !== PV._postProcesses[gV]) {
                  fV = PV._postProcesses[gV];
                  break
                } const IV = {
                width: this.width,
                height: this.height
              },
              SV = {
                generateMipMaps: tV,
                generateDepthBuffer: pV || fV === this,
                generateStencilBuffer: (pV || fV === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(IV, SV, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(IV, SV, 1)), this._texelSize.IPV(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let VV;
            if (this._shareOutputWithPostProcess) VV = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) VV = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let XV;
              VV = this.inputTexture;
              for (let PV = 0; PV < this._textureCache.length; PV++)
                if (this._textureCache[PV].texture === VV) {
                  XV = this._textureCache[PV];
                  break
                } XV && (XV.lastUsedRenderId = this._renderId)
            }
            return VV
          }
          activate(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              PV = arguments.length > 2 ? arguments[2] : void 0;
            const tV = null === VV || void 0 !== VV.cameraRigMode ? VV || this.YVV : null,
              pV = tV?.xJ() ?? VV,
              fV = pV.QL(),
              IV = fV.getCaps().maxTextureSize,
              SV = (XV ? XV.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              gV = (XV ? XV.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let jV = this._options.width || SV,
              ZV = this._options.height || gV;
            const cV = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let kV = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const VV = fV.currentViewport;
                VV && (jV *= VV.width, ZV *= VV.height)
              }(cV || this.alwaysForcePOT) && (this._options.width || (jV = fV.needPOTTextures ? (0, bV.c)(jV, IV, this.scaleMode) : jV), this._options.height || (ZV = fV.needPOTTextures ? (0, bV.c)(ZV, IV, this.scaleMode) : ZV)), this.width === jV && this.height === ZV && (kV = this._getTarget()) || this.resize(jV, ZV, tV, cV, PV), this._textures.forEach((VV => {
                VV.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(VV, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return kV || (kV = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.IPV(SV / jV, gV / ZV), this._engine.bindFramebuffer(kV, 0, SV, gV, this.forceFullscreenViewport)) : (this._scaleRatio.IPV(1, 1), this._engine.bindFramebuffer(kV, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(tV), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : pV.clearColor, pV._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), kV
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
            let VV;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.QL().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), VV = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", VV?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let VV = this._textureCache.length - 1; VV >= 0; VV--) this._textureCache[VV].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(VV) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = VV.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(VV) {
            let XV;
            if (VV = VV || this.YVV, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (XV = this._parentContainer.postProcesses.indexOf(this), XV > -1 && this._parentContainer.postProcesses.splice(XV, 1), this._parentContainer = null), XV = this._engine.postProcesses.indexOf(this), -1 !== XV && this._engine.postProcesses.splice(XV, 1), this.HJ.notifyObservers(), VV) {
              if (VV.detachPostProcess(this), XV = VV._postProcesses.indexOf(this), 0 === XV && VV._postProcesses.length > 0) {
                const VV = this.YVV._getFirstPostProcess();
                VV && VV.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const VV = jV.b.Serialize(this),
              XV = this.getCamera() || this._scene && this._scene.activeCamera;
            return VV.customType = "BABYLON." + this.getClassName(), VV.cameraId = XV ? XV.id : null, VV.reusable = this._reusable, VV.textureType = this._textureType, VV.fragmentUrl = this._fragmentUrl, VV.parameters = this._parameters, VV.samplers = this._samplers, VV.uniformBuffers = this._uniformBuffers, VV.options = this._options, VV.defines = this._postProcessDefines, VV.textureFormat = this._textureFormat, VV.vertexUrl = this._vertexUrl, VV.indexParameters = this._indexParameters, VV
          }
          clone() {
            const XV = this.serialize();
            XV._engine = this._engine, XV.cameraId = null;
            const PV = VV.Parse(XV, this._scene, "");
            return PV ? (PV.onActivateObservable = this.onActivateObservable.clone(), PV.onSizeChangedObservable = this.onSizeChangedObservable.clone(), PV.onApplyObservable = this.onApplyObservable.clone(), PV.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), PV.onAfterRenderObservable = this.onAfterRenderObservable.clone(), PV._prePassEffectConfiguration = this._prePassEffectConfiguration, PV) : null
          }
          static Parse(VV, XV, PV) {
            const tV = (0, ZV.d)(VV.customType);
            if (!tV || !tV._Parse) return null;
            const pV = XV ? XV.getCameraById(VV.cameraId) : null;
            return tV._Parse(VV, pV, XV, PV)
          }
          static _Parse(XV, PV, tV, pV) {
            return jV.b.Parse((() => new VV(XV.name, XV.fragmentUrl, XV.parameters, XV.samplers, XV.options, PV, XV.renderTargetSamplingMode, XV._engine, XV.reusable, XV.defines, XV.textureType, XV.vertexUrl, XV.indexParameters, !1, XV.textureFormat)), XV, tV, pV)
          }
        }, (() => {
          const PV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          XV = [(0, gV.K)()], SV = [(0, gV.K)()], cV = [(0, gV.K)()], LV = [(0, gV.K)()], TV = [(0, gV.K)()], nV = [(0, gV.r)()], eV = [(0, gV.K)()], sV = [(0, gV.K)()], YV = [(0, gV.K)()], UV = [(0, gV.K)()], CV = [(0, gV.K)()], lV = [(0, gV.K)()], EV = [(0, gV.K)()], OV = [(0, gV.K)()], FV = [(0, gV.K)("samples")], KV = [(0, gV.K)()], (0, tV.j)(VV, null, SV, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: VV => "name" in VV,
              get: VV => VV.name
            },
            metadata: PV
          }, null, rV), (0, tV.j)(VV, null, YV, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "alphaMode" in VV,
              get: VV => VV.alphaMode
            },
            metadata: PV
          }, null, rV), (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: VV => "uniqueId" in VV,
              get: VV => VV.uniqueId,
              set: (VV, XV) => {
                VV.uniqueId = XV
              }
            },
            metadata: PV
          }, WV, dV), (0, tV.j)(null, null, cV, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: VV => "width" in VV,
              get: VV => VV.width,
              set: (VV, XV) => {
                VV.width = XV
              }
            },
            metadata: PV
          }, aV, iV), (0, tV.j)(null, null, LV, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: VV => "height" in VV,
              get: VV => VV.height,
              set: (VV, XV) => {
                VV.height = XV
              }
            },
            metadata: PV
          }, zV, uV), (0, tV.j)(null, null, TV, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "renderTargetSamplingMode" in VV,
              get: VV => VV.renderTargetSamplingMode,
              set: (VV, XV) => {
                VV.renderTargetSamplingMode = XV
              }
            },
            metadata: PV
          }, vV, DV), (0, tV.j)(null, null, nV, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "clearColor" in VV,
              get: VV => VV.clearColor,
              set: (VV, XV) => {
                VV.clearColor = XV
              }
            },
            metadata: PV
          }, BV, QV), (0, tV.j)(null, null, eV, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: VV => "autoClear" in VV,
              get: VV => VV.autoClear,
              set: (VV, XV) => {
                VV.autoClear = XV
              }
            },
            metadata: PV
          }, oV, hV), (0, tV.j)(null, null, sV, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "forceAutoClearInAlphaMode" in VV,
              get: VV => VV.forceAutoClearInAlphaMode,
              set: (VV, XV) => {
                VV.forceAutoClearInAlphaMode = XV
              }
            },
            metadata: PV
          }, qV, GV), (0, tV.j)(null, null, UV, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: VV => "alphaConstants" in VV,
              get: VV => VV.alphaConstants,
              set: (VV, XV) => {
                VV.alphaConstants = XV
              }
            },
            metadata: PV
          }, JV, NV), (0, tV.j)(null, null, CV, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "enablePixelPerfectMode" in VV,
              get: VV => VV.enablePixelPerfectMode,
              set: (VV, XV) => {
                VV.enablePixelPerfectMode = XV
              }
            },
            metadata: PV
          }, RV, MV), (0, tV.j)(null, null, lV, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: VV => "forceFullscreenViewport" in VV,
              get: VV => VV.forceFullscreenViewport,
              set: (VV, XV) => {
                VV.forceFullscreenViewport = XV
              }
            },
            metadata: PV
          }, AV, yV), (0, tV.j)(null, null, EV, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "scaleMode" in VV,
              get: VV => VV.scaleMode,
              set: (VV, XV) => {
                VV.scaleMode = XV
              }
            },
            metadata: PV
          }, xV, HV), (0, tV.j)(null, null, OV, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: VV => "alwaysForcePOT" in VV,
              get: VV => VV.alwaysForcePOT,
              set: (VV, XV) => {
                VV.alwaysForcePOT = XV
              }
            },
            metadata: PV
          }, mV, VX), (0, tV.j)(null, null, FV, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: VV => "_samples" in VV,
              get: VV => VV._samples,
              set: (VV, XV) => {
                VV._samples = XV
              }
            },
            metadata: PV
          }, XX, PX), (0, tV.j)(null, null, KV, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: VV => "adaptScaleToCurrentViewport" in VV,
              get: VV => VV.adaptScaleToCurrentViewport,
              set: (VV, XV) => {
                VV.adaptScaleToCurrentViewport = XV
              }
            },
            metadata: PV
          }, tX, pX), PV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PV
          })
        })(), VV
      })(),
      TV = !1;

    function wV() {
      TV || (TV = !0, cV.d.prototype.setTextureFromPostProcess = function(VV, XV, PV) {
        let tV = null;
        XV && (XV._forcedOutputTexture ? tV = XV._forcedOutputTexture : XV._textures.data[XV._currentRenderTextureInd] && (tV = XV._textures.data[XV._currentRenderTextureInd])), this._bindTexture(VV, tV?.texture ?? null, PV)
      }, cV.d.prototype.setTextureFromPostProcessOutput = function(VV, XV, PV) {
        this._bindTexture(VV, XV?._outputTexture?.texture ?? null, PV)
      }, SV.c.prototype.setTextureFromPostProcess = function(VV, XV) {
        this._engine.setTextureFromPostProcess(this._samplers[VV], XV, VV)
      }, SV.c.prototype.setTextureFromPostProcessOutput = function(VV, XV) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[VV], XV, VV)
      }, (0, ZV.g)("BABYLON.PostProcess", LV))
    }
  },
  55578: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV,
      f: () => fV
    });
    var tV = PV(55555),
      pV = PV(39991);
    class fV extends tV.g {
      _gatherImports(VV, XV) {
        VV ? (this._webGPUReady = !0, XV.push(Promise.all([PV.e(706).then((() => PV(66054)))]))) : XV.push(Promise.all([PV.e(707).then((() => PV(66061)))])), super._gatherImports(VV, XV)
      }
      constructor(VV) {
        let XV = arguments.length > 2 ? arguments[2] : void 0;
        const PV = {
          name: VV,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || pV.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: fV.FragmentUrl,
          ...XV
        };
        PV.engine || (PV.engine = pV.c.LastCreatedEngine), super(PV)
      }
    }
    fV.FragmentUrl = "pass";
    class IV extends tV.g {
      _gatherImports(VV, XV) {
        VV ? (this._webGPUReady = !0, XV.push(Promise.all([PV.e(708).then((() => PV(66063)))]))) : XV.push(Promise.all([PV.e(709).then((() => PV(66066)))])), super._gatherImports(VV, XV)
      }
      constructor(VV) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: VV,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || pV.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: IV.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(VV) {
        if (!(VV < 0 || VV > 5)) switch (this._face = VV, this._face) {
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
    IV.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);