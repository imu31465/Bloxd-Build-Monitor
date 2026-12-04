export const id = 663;
export const ids = [663];
export const modules = {
  56646: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => JF
    });
    var KF = IF(40097),
      sF = IF(40071),
      AF = IF(43929),
      uF = IF(43600),
      iF = IF(43402),
      bF = IF(41720),
      oF = IF(43585),
      rF = IF(43608),
      GF = IF(40083),
      kF = IF(43358),
      QF = IF(43571),
      YF = IF(43652);
    class zF {
      get renderList() {
        return this._renderList
      }
      set renderList(FF) {
        this._renderList !== FF && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), FF && (this._unObserveRenderList = (0, GF.d)(FF, this._renderListHasChanged)), this._renderList = FF)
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
              const cF = this._renderPassIds[FF];
              this._engine._renderPassNames[cF] = `${this._name}#${FF}`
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
      setMaterialForRendering(FF, cF) {
        let IF;
        IF = Array.isArray(FF) ? FF : [FF];
        for (let KF = 0; KF < IF.length; ++KF)
          for (let FF = 0; FF < this.options.numPasses; ++FF) {
            let sF = IF[KF];
            IF[KF].Gw && (sF = IF[KF].ZoF), sF.setMaterialForRenderPass(this._renderPassIds[FF], void 0 !== cF ? Array.isArray(cF) ? cF[FF] : cF : void 0)
          }
      }
      _freezeActiveMeshes(FF) {
        this._freezeActiveMeshesCancel = (0, kF.c)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, FF)
            for (let FF = 0; FF < this._activeMeshes.length; FF++) this._activeMeshes.data[FF]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((FF, cF) => {
          this._freezeActiveMeshesCancel = null, cF ? (bF.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), FF && bF.e.Error(FF)) : (bF.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), FF && (bF.e.Error(FF), FF.stack && bF.e.Error(FF.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let FF = 0; FF < this._activeMeshes.length; FF++) this._activeMeshes.data[FF]._unFreeze();
        this._isFrozen = !1
      }
      constructor(FF, cF, IF) {
        this._unObserveRenderList = null, this._renderListHasChanged = (FF, cF) => {
          const IF = this._renderList ? this._renderList.length : 0;
          if (0 === cF && IF > 0 || 0 === IF)
            for (const KF of this._scene.meshes) KF._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new KF.c, this.onAfterRenderObservable = new KF.c, this.onBeforeRenderingManagerRenderObservable = new KF.c, this.onAfterRenderingManagerRenderObservable = new KF.c, this.onInitRenderingObservable = new KF.c, this.onFinishRenderingObservable = new KF.c, this.onFastPathRenderObservable = new KF.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new QF.f(256), this._activeBoundingBoxes = new QF.f(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = FF, this._scene = cF, this._engine = this._scene.gY(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...IF
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new rF.e(cF), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const FF of this._scene.lights) FF.getTypeID() === YF.e.LIGHTTYPEID_CLUSTERED_CONTAINER && FF.isSupported && FF._updateBatches(this.activeCamera).render()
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
      _createSceneUBO(FF, cF) {
        const IF = this._scene.gY(),
          KF = new oF.e(IF, void 0, cF, FF, void 0, !1);
        return KF.addUniform("viewProjection", 16), cF && KF.addUniform("viewProjectionR", 16), KF.addUniform("view", 16), KF.addUniform("projection", 16), KF.addUniform("vEyePosition", 4), KF.addUniform("inverseProjection", 16), KF
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const FF = this._engine._currentRenderTarget,
          cF = !(!FF || !FF.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const FF = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${FF} for ${this.name}`, cF)), this._sceneUBOIsMultiview.push(cF)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== cF && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, cF), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = cF);
        const IF = this._sceneUBOs[this._currentSceneUBOIndex++];
        return IF.unbindEffect(), IF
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
      isReadyForRendering(FF, cF) {
        this.prepareRenderList(), this.initRender(FF, cF);
        const IF = this._checkReadiness();
        return this.finishRender(), IF
      }
      prepareRenderList() {
        const FF = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let cF = 0; cF < this._waitingRenderList.length; cF++) {
              const IF = this._waitingRenderList[cF],
                KF = FF.getMeshById(IF);
              KF && this.renderList.push(KF)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const FF = this._scene.meshes;
          for (let cF = 0; cF < FF.length; cF++) {
            const IF = FF[cF];
            this.renderListPredicate(IF) && this.renderList.push(IF)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(FF, cF) {
        const IF = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), IF && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(IF.getViewMatrix(), IF.getProjectionMatrix(!0)), this._scene._activeCamera = IF, this._engine.setViewport(IF.rigParent ? IF.rigParent.viewport : IF.viewport, FF, cF)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const FF = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (FF.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), FF._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== FF.activeCamera && FF.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), FF.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[FF], this.onBeforeRenderObservable.notifyObservers(FF);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(FF);
        else {
          const cF = this._prepareRenderingManager(FF),
            IF = this._scene.getOutlineRenderer?.(),
            KF = IF?.enabled;
          IF && (IF.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(FF), this._renderingManager.render(this.customRenderFunction, cF, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(FF), IF && (IF.enabled = KF)
        }
        cF || this.onAfterRenderObservable.notifyObservers(FF), this._engine.currentRenderPassId = IF
      }
      _checkReadiness() {
        const FF = this._scene,
          cF = this._engine.currentRenderPassId;
        let IF = !0;
        FF.getViewMatrix() || FF.updateTransformMatrix();
        const KF = this.options.numPasses;
        for (let sF = 0; sF < KF && IF; sF++) {
          const cF = this.renderList ? this.renderList : FF.frameGraph ? FF.meshes : FF.getActiveMeshes().data,
            AF = this.renderList || FF.frameGraph ? cF.length : FF.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[sF], this.onBeforeRenderObservable.notifyObservers(sF);
          let uF = null,
            iF = AF;
          this.getCustomRenderList && (uF = this.getCustomRenderList(sF, cF, AF), uF && (iF = uF.length)), uF || (uF = cF), this.options.doNotChangeAspectRatio || FF.updateTransformMatrix(!0);
          for (let FF = 0; FF < iF && IF; ++FF) {
            const cF = uF[FF];
            if (!cF.isEnabled() || cF.isBlocked || !cF.isVisible || !cF.dL) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(cF, this.refreshRate, !0)) {
                IF = !1;
                continue
              }
            } else if (!cF.isReady(!0)) {
              IF = !1;
              continue
            }
            let KF = cF._edgesRenderer,
              sF = cF.hasThinInstances;
            if (cF.Gw) {
              const FF = cF.ZoF;
              FF.edgesShareWithInstances && FF._edgesRenderer?.isEnabled && (KF = FF._edgesRenderer, sF = !0)
            } else cF.noF && cF.edgesShareWithInstances && (sF = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && KF?.isEnabled && (KF.isReady(sF) || (IF = !1))
          }
          if (this.renderParticles && FF.particlesEnabled) {
            const cF = this.particleSystemList || FF.uC;
            for (const FF of cF) FF.isReady() || (IF = !1)
          }
          if (this.renderSprites && FF.spritesEnabled) {
            const cF = this.spriteManagerList || FF.spriteManagers;
            if (cF)
              for (const KF of cF) FF.activeCamera && 0 === (KF.layerMask & FF.activeCamera.layerMask) || KF.isReady && !KF.isReady() && (IF = !1)
          }
          this.onAfterRenderObservable.notifyObservers(sF), KF > 1 && (FF.incrementRenderId(), FF.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = cF, IF
      }
      _prepareRenderingManager() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = this._scene;
        let KF, sF, AF = null;
        const uF = this.renderList ? this.renderList : IF.frameGraph ? IF.meshes : IF.getActiveMeshes().data,
          iF = this.renderList || IF.frameGraph ? uF.length : IF.getActiveMeshes().length;
        if (this.getCustomRenderList && (AF = this.getCustomRenderList(FF, uF, iF)), AF) KF = AF.length, sF = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !cF && !this._engine.isWebGPU) return uF;
          this._defaultRenderListPrepared = !0, AF = uF, KF = iF, sF = !this.renderList || this.forceLayerMaskCheck
        }
        const bF = IF.activeCamera,
          oF = this.cameraForLOD ?? bF,
          rF = IF.getBoundingBoxRenderer?.();
        if (IF._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && rF) {
            rF.reset();
            for (let FF = 0; FF < this._activeBoundingBoxes.length; FF++) {
              const cF = this._activeBoundingBoxes.data[FF];
              rF.renderList.push(cF)
            }
          }
          return AF
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), rF && rF.reset(), this.renderMeshes) {
          const FF = IF.getRenderId(),
            cF = IF.getFrameId();
          for (let uF = 0; uF < KF; uF++) {
            const KF = AF[uF];
            if (KF && !KF.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(KF, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!KF.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let AF, uF;
              if (oF) {
                const FF = KF._internalAbstractMeshDataInfo._currentLOD.get(oF);
                FF && FF[1] === cF ? AF = FF[0] : (AF = IF.customLODSelector ? IF.customLODSelector(KF, oF) : KF.getLOD(oF), FF ? (FF[0] = AF, FF[1] = cF) : KF._internalAbstractMeshDataInfo._currentLOD.set(oF, [AF, cF]))
              } else AF = KF;
              if (!AF) continue;
              if (AF !== KF && 0 !== AF.billboardMode && AF.computeWorldMatrix(), AF._preActivateForIntermediateRendering(FF), uF = !(!sF || !bF) && 0 === (KF.layerMask & bF.layerMask), KF.isEnabled() && KF.isVisible && KF.dL && !uF) {
                if (this._activeMeshes.push(KF), AF._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, AF !== KF && AF._activate(FF, !0), this.enableBoundingBoxRendering && rF && rF._preActiveMesh(KF), KF._activate(FF, !0) && KF.dL.length) {
                  KF.Gw ? KF._internalAbstractMeshDataInfo._actAsRegularMesh && (AF = KF) : AF._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, AF._internalAbstractMeshDataInfo._isActiveIntermediate = !0, IF._prepareSkeleton(AF);
                  for (let FF = 0; FF < AF.dL.length; FF++) {
                    const cF = AF.dL[FF];
                    this.enableBoundingBoxRendering && rF && rF._evaluateSubMesh(KF, cF), this._renderingManager.dispatch(cF, AF)
                  }
                }
                KF._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && rF && cF)
          for (let GF = 0; GF < rF.renderList.length; GF++) {
            const FF = rF.renderList.data[GF];
            this._activeBoundingBoxes.push(FF)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const FF = this.particleSystemList || IF.uC;
          for (let cF = 0; cF < FF.length; cF++) {
            const IF = FF[cF],
              KF = IF.emitter;
            IF.isStarted() && KF && (!KF.position || KF.isEnabled()) && this._renderingManager.dispatchParticles(IF)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return AF
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(FF, cF, IF, KF)
      }
      setRenderingAutoClearDepthStencil(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(FF, cF, IF, KF), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const FF = new zF(this.name, this._scene, this.options);
        return this.renderList && (FF.renderList = this.renderList.slice(0)), FF
      }
      dispose() {
        const FF = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          cF = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let IF = 0; IF < cF; IF++) {
          const cF = FF[IF];
          cF && void 0 !== cF.getMaterialForRenderPass(this.renderPassId) && cF.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const IF of this._sceneUBOs) IF.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === zF.REFRESHRATE_RENDER_ONCE && (this.refreshRate = zF.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    zF.REFRESHRATE_RENDER_ONCE = 0, zF.REFRESHRATE_RENDER_ONEVERYFRAME = 1, zF.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var BF = IF(43351);
    class JF extends AF.e {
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
      setMaterialForRendering(FF, cF) {
        this._objectRenderer.setMaterialForRendering(FF, cF)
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
        const cF = this.vN();
        cF && cF.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(FF, cF, IF) {
        let uF, iF, oF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          rF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          GF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          kF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          QF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : AF.e.TRILINEAR_SAMPLINGMODE,
          YF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          BF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          JF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          SF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          VF = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          tF = arguments.length > 13 ? arguments[13] : void 0,
          RF = arguments.length > 14 ? arguments[14] : void 0,
          pF = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          fF = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          MF = !0,
          eF = !1;
        if ("object" === typeof oF) {
          const FF = oF;
          oF = !!FF.generateMipMaps, rF = FF.doNotChangeAspectRatio ?? !0, GF = FF.type ?? 0, kF = !!FF.isCube, QF = FF.samplingMode ?? AF.e.TRILINEAR_SAMPLINGMODE, YF = FF.generateDepthBuffer ?? !0, BF = !!FF.generateStencilBuffer, JF = !!FF.isMulti, SF = FF.format ?? 5, VF = !!FF.delayAllocation, tF = FF.samples, RF = FF.creationFlags, pF = !!FF.noColorAttachment, fF = !!FF.useSRGBBuffer, uF = FF.colorAttachment, MF = FF.gammaSpace ?? MF, iF = FF.existingObjectRenderer, eF = !!FF.enableClusteredLights
        }
        if (super(null, IF, !oF, void 0, QF, void 0, void 0, void 0, void 0, SF), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new KF.c, this.onAfterUnbindObservable = new KF.c, this.onClearObservable = new KF.c, this.onResizeObservable = new KF.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = sF.o.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(IF = this.vN())) return;
        const DF = this.vN().gY();
        this._gammaSpace = MF, this._coordinatesMode = AF.e.PROJECTION_MODE, this.name = FF, this.isRenderTarget = !0, this._initialSizeParameter = cF, this._dontDisposeObjectRenderer = !!iF, this._processSizeParameter(cF), this._objectRenderer = iF ?? new zF(FF, IF, {
          numPasses: kF ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: rF,
          enableClusteredLights: eF
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const FF = this._scene;
          if (!this._disableEngineStages)
            for (const cF of FF._beforeRenderTargetClearStage) cF.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(DF) : this.skipInitialClear || DF.clear(this.clearColor ?? FF.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || FF.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const cF of FF._beforeRenderTargetDrawStage) cF.action(this, this._currentFaceIndex, this._currentLayer);
          DF._debugPushGroup && DF._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (DF._debugPopGroup && DF._debugPopGroup(), !this._disableEngineStages)
            for (const cF of this._scene._afterRenderTargetDrawStage) cF.action(this, this._currentFaceIndex, this._currentLayer);
          const FF = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const cF of this._scene._afterRenderTargetPostProcessStage) cF.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = FF), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), DF) : bF.e.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(DF) : this.skipInitialClear || DF.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = DF.onResizeObservable.add((() => {})), this._generateMipMaps = !!oF, this._doNotChangeAspectRatio = rF, JF || (this._renderTargetOptions = {
          generateMipMaps: oF,
          type: GF,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: YF,
          generateStencilBuffer: BF,
          samples: tF,
          creationFlags: RF,
          noColorAttachment: pF,
          useSRGBBuffer: fF,
          colorAttachment: uF,
          label: this.name
        }, this.samplingMode === AF.e.NEAREST_SAMPLINGMODE && (this.wrapU = AF.e.CLAMP_ADDRESSMODE, this.wrapV = AF.e.CLAMP_ADDRESSMODE), VF || (kF ? (this._renderTarget = IF.gY().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = AF.e.INVCUBIC_MODE, this._textureMatrix = sF.e.Identity()) : this._renderTarget = IF.gY().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== tF && (this.samples = tF)))
      }
      createDepthStencilTexture() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          AF = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(FF, cF, IF, KF, sF, AF)
      }
      _processSizeParameter(FF) {
        if (FF.ratio) {
          this._sizeRatio = FF.ratio;
          const cF = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(cF.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(cF.getRenderHeight(), this._sizeRatio)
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
          const FF = this.vN();
          if (!FF) return;
          this._postProcessManager = new uF.b(FF), this._postProcesses = new Array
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
        const cF = this._postProcesses.indexOf(FF); - 1 !== cF && (this._postProcesses.splice(cF, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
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
        const cF = this._size.depth;
        return cF || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(FF) {
        const cF = Math.max(1, this.getRenderSize() * FF);
        this.resize(cF)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(FF) {
        const cF = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const IF = this.vN();
        IF && (this._processSizeParameter(FF), this._renderTarget = cF ? IF.gY().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : IF.gY().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(FF, cF)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => IF(56655))).then((FF => this._dumpTools = FF))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const FF = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), FF
      }
      _render() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = this.vN();
        if (!IF) return;
        void 0 !== this.useCameraPostProcesses && (FF = this.useCameraPostProcesses);
        const KF = IF.gY();
        if (KF._debugPushGroup && KF._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let sF = 0; sF < 6; sF++) this._renderToTarget(sF, FF, cF), IF.incrementRenderId(), IF.resetCachedMaterial();
          else this._renderToTarget(0, FF, cF);
        else
          for (let sF = 0; sF < this.getRenderLayers(); sF++) this._renderToTarget(0, FF, cF, sF), IF.incrementRenderId(), IF.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), KF._debugPopGroup && KF._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(FF, cF) {
        const IF = FF * cF,
          KF = (0, iF.n)(IF + 16384 / (128 + IF));
        return Math.min((0, iF.b)(FF), KF)
      }
      _bindFrameBuffer() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const IF = this.vN();
        if (!IF) return;
        const KF = IF.gY();
        this._renderTarget && KF.bindFramebuffer(this._renderTarget, this.isCube ? FF : void 0, void 0, void 0, this.ignoreCameraViewport, 0, cF)
      }
      _unbindFrameBuffer(FF, cF) {
        this._renderTarget && FF.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(cF)
        }))
      }
      _prepareFrame(FF, cF, IF, KF) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(cF, IF) : KF && FF.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(cF, IF)
      }
      _renderToTarget(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sF = this.vN();
        if (!sF) return;
        const AF = sF.gY();
        this._currentFaceIndex = FF, this._currentLayer = KF, this._currentUseCameraPostProcess = cF, this._currentDumpForDebug = IF, this._prepareFrame(sF, FF, KF, cF), this._objectRenderer.render(FF + KF, !0), this._unbindFrameBuffer(AF, FF), this._texture && this.isCube && 5 === FF && AF.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(FF, cF, IF, KF)
      }
      setRenderingAutoClearDepthStencil(FF, cF) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(FF, cF)
      }
      clone() {
        const FF = this.getSize(),
          cF = new JF(this.name, FF, this.vN(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return cF.hasAlpha = this.hasAlpha, cF.level = this.level, cF.coordinatesMode = this.coordinatesMode, this.renderList && (cF.renderList = this.renderList.slice(0)), cF
      }
      serialize() {
        if (!this.name) return null;
        const FF = super.serialize();
        if (FF.renderTargetSize = this.getRenderSize(), FF.renderList = [], this.renderList)
          for (let cF = 0; cF < this.renderList.length; cF++) FF.renderList.push(this.renderList[cF].id);
        return FF
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.vN().gY().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const FF = this.vN();
        if (!FF) return;
        let cF = FF.customRenderTargets.indexOf(this);
        cF >= 0 && FF.customRenderTargets.splice(cF, 1);
        for (const IF of FF.cameras) cF = IF.customRenderTargets.indexOf(this), cF >= 0 && IF.customRenderTargets.splice(cF, 1);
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
    JF.REFRESHRATE_RENDER_ONCE = zF.REFRESHRATE_RENDER_ONCE, JF.REFRESHRATE_RENDER_ONEVERYFRAME = zF.REFRESHRATE_RENDER_ONEVERYFRAME, JF.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = zF.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(JF.prototype, "noPrePassRenderer") || Object.defineProperty(JF.prototype, "noPrePassRenderer", (0, BF.e)("RenderTargetTexture", "noPrePassRenderer"))
  },
  56629: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF,
      h: () => rF
    });
    var KF = IF(43592),
      sF = IF(41073),
      AF = IF(40097),
      uF = IF(43309),
      iF = IF(43796);
    const bF = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class oF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bF;
        this._fullscreenViewport = new sF.c(0, 0, 1, 1);
        const IF = cF.positions ?? bF.positions,
          AF = cF.indices ?? bF.indices;
        this.engine = FF, this._vertexBuffers = {
          [KF.o.PositionKind]: new KF.o(FF, IF, KF.o.PositionKind, !1, !1, 2)
        }, this._indexBuffer = FF.createIndexBuffer(AF), this._indexBufferLength = AF.length, this._onContextRestoredObserver = FF.EY.add((() => {
          this._indexBuffer = FF.createIndexBuffer(AF);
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
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = cF, this.engine.stencilState.stencilTest = IF, this.engine.enableEffect(FF.drawWrapper), this.bindBuffers(FF.effect), FF.onApplyObservable.notifyObservers({})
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
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!FF.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const IF = null === cF ? null : this._isRenderTargetTexture(cF) ? cF.renderTarget : cF;
        IF && this.engine.bindFramebuffer(IF), this.applyEffectWrapper(FF), this.draw(), IF && this.engine.unBindFramebuffer(IF), this.restoreStates()
      }
      dispose() {
        const FF = this._vertexBuffers[KF.o.PositionKind];
        FF && (FF.dispose(), delete this._vertexBuffers[KF.o.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.EY.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class rF {
      static RegisterShaderCodeProcessing(FF, cF) {
        cF ? rF._CustomShaderCodeProcessing[FF ?? ""] = cF : delete rF._CustomShaderCodeProcessing[FF ?? ""]
      }
      static _GetShaderCodeProcessing(FF) {
        return rF._CustomShaderCodeProcessing[FF] ?? rF._CustomShaderCodeProcessing[""]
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
        this.alphaMode = 0, this.onEffectCreatedObservable = new AF.c(void 0, !0), this.onApplyObservable = new AF.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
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
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.EY.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new iF.e(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const cF = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, cF, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          KF = arguments.length > 2 ? arguments[2] : void 0,
          sF = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, sF && this._importPromises.push(...sF);
        const AF = this.options.engine.isWebGPU && !rF.ForceGLSL;
        this._gatherImports(AF, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(AF && this._webGPUReady ? IF.e(716).then((() => IF(67192))) : IF.e(705).then((() => IF(67034)))), void 0 !== KF && KF(AF, this._importPromises), AF && this._webGPUReady && (this.options.shaderLanguage = 1), FF || this.updateEffect(cF)
      }
      updateEffect() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          KF = arguments.length > 3 ? arguments[3] : void 0,
          sF = arguments.length > 4 ? arguments[4] : void 0,
          AF = arguments.length > 5 ? arguments[5] : void 0,
          iF = arguments.length > 6 ? arguments[6] : void 0,
          bF = arguments.length > 7 ? arguments[7] : void 0;
        const oF = rF._GetShaderCodeProcessing(this.name);
        if (oF?.defineCustomBindings) {
          const KF = cF?.slice() ?? [];
          KF.push(...this.options.uniforms);
          const sF = IF?.slice() ?? [];
          sF.push(...this.options.samplers), FF = oF.defineCustomBindings(this.name, FF, KF, sF), cF = KF, IF = sF
        }
        this.options.defines = FF || "";
        const GF = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let kF;
        kF = this.options.extraInitializationsAsync ? async () => {
          await (GF?.()), await this.options.extraInitializationsAsync()
        }: GF, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: iF ?? this._shaderPath.vertex,
          fragment: bF ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: cF || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: IF || this.options.samplers,
          defines: null !== FF ? FF : "",
          fallbacks: null,
          onCompiled: sF ?? this.options.onCompiled,
          onError: AF ?? null,
          indexParameters: KF || this.options.indexParameters,
          processCodeAfterIncludes: oF?.processCodeAfterIncludes ? (FF, cF) => oF.processCodeAfterIncludes(this.name, FF, cF) : null,
          processFinalCode: oF?.processFinalCode ? (FF, cF) => oF.processFinalCode(this.name, FF, cF) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: kF
        }, this.options.engine) : this._drawWrapper.effect = new uF.d(this._shaderPath, this.options.attributeNames, cF || this.options.uniforms, IF || this.options.samplerNames, this.options.engine, FF, void 0, sF || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, kF), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !FF && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), rF._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.gY().EY.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    rF.ForceGLSL = !1, rF._CustomShaderCodeProcessing = {}
  },
  56655: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      Dispose: () => SF,
      DumpData: () => JF,
      DumpDataAsync: () => BF,
      DumpFramebuffer: () => zF,
      DumpTools: () => VF,
      EncodeImageAsync: () => YF,
      RegisterDumpTools: () => RF
    });
    var KF = IF(43459),
      sF = IF(56629),
      AF = IF(43558),
      uF = IF(40104),
      iF = IF(40093),
      bF = IF(41720),
      oF = IF(43518),
      rF = IF(43467);
    let GF = null;
    async function kF() {
      return GF || (GF = async function() {
        const FF = iF.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        FF instanceof OffscreenCanvas && bF.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: cF
        } = await Promise.resolve().then((() => IF(43307)));
        if (!cF.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const KF = new cF(FF, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        iF.e.Instances.pop(), iF.e.OnEnginesDisposedObservable.add((FF => {
          KF && FF !== KF && !KF.Ix && 0 === iF.e.Instances.length && SF()
        })), KF.getCaps().parallelShaderCompile = void 0;
        const AF = new sF.d(KF),
          {
            passPixelShader: uF
          } = await IF.e(724).then((() => IF(67263))),
          oF = new sF.h({
            engine: KF,
            name: uF.name,
            fragmentShader: uF.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: FF,
          dumpEngine: {
            engine: KF,
            renderer: AF,
            wrapper: oF
          }
        }
      }()), await GF
    }
    let QF = (() => {
      var FF;
      let cF, IF = [];
      return FF = class {
        static async EncodeImageAsync(FF, cF, IF, KF, sF, uF) {
          const iF = await kF(),
            bF = iF.dumpEngine;
          bF.engine.setSize(cF, IF, !0);
          const oF = bF.engine.createRawTexture(FF, cF, IF, 5, !1, !sF, 1);
          return bF.renderer.setViewport(), bF.renderer.applyEffectWrapper(bF.wrapper), bF.wrapper.effect._bindTexture("textureSampler", oF), bF.renderer.draw(), oF.dispose(), await new Promise(((FF, cF) => {
            AF.l.ToBlob(iF.canvas, (IF => {
              IF ? FF(IF) : cF(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), KF, uF)
          }))
        }
      }, (() => {
        const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [rF.f], (0, KF.f)(FF, null, cF, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: FF => "EncodeImageAsync" in FF,
            get: FF => FF.EncodeImageAsync
          },
          metadata: sF
        }, null, IF), sF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sF
        }), (0, KF.h)(FF, IF)
      })(), FF
    })();
    const YF = QF.EncodeImageAsync;
    async function zF(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        AF = arguments.length > 5 ? arguments[5] : void 0,
        uF = arguments.length > 6 ? arguments[6] : void 0;
      const iF = await IF.readPixels(0, 0, FF, cF);
      JF(FF, cF, new Uint8Array(iF.buffer), KF, sF, AF, !0, void 0, uF)
    }
    async function BF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sF = arguments.length > 4 ? arguments[4] : void 0,
        iF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        rF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        GF = arguments.length > 7 ? arguments[7] : void 0;
      if (IF instanceof Float32Array) {
        const FF = new Uint8Array(IF.length);
        let cF = IF.length;
        for (; cF--;) {
          const KF = IF[cF];
          FF[cF] = Math.round(255 * (0, uF.Clamp)(KF))
        }
        IF = FF
      }
      const kF = await QF.EncodeImageAsync(IF, FF, cF, KF, iF, GF);
      void 0 !== sF && AF.l.DownloadBlob(kF, sF), kF.type !== KF && bF.e.Warn(`DumpData: The requested mimeType '${KF}' is not supported. The result has mimeType '${kF.type}' instead.`);
      const YF = await kF.arrayBuffer();
      return rF ? YF : `data:${KF};base64,${(0,oF.k)(YF)}`
    }

    function JF(FF, cF, IF, KF) {
      let sF = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== sF || KF || (sF = ""), BF(FF, cF, IF, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", sF, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((FF => {
        KF && KF(FF)
      }))
    }

    function SF() {
      GF && (GF?.then((FF => {
        FF.canvas instanceof HTMLCanvasElement && FF.canvas.remove(), FF.dumpEngine && (FF.dumpEngine.engine.dispose(), FF.dumpEngine.renderer.dispose(), FF.dumpEngine.wrapper.dispose())
      })), GF = null)
    }
    const VF = {
      DumpData: JF,
      DumpDataAsync: BF,
      DumpFramebuffer: zF,
      Dispose: SF
    };
    let tF = !1;

    function RF() {
      if (tF) return;
      tF = !0;
      AF.l.DumpData = JF, AF.l.DumpDataAsync = BF, AF.l.DumpFramebuffer = zF
    }
  },
  56637: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => QF,
      g: () => YF,
      i: () => zF
    });
    var KF = IF(43929),
      sF = IF(56646),
      AF = IF(43459),
      uF = IF(56626),
      iF = IF(43481),
      bF = IF(56650),
      oF = IF(43467);
    class rF extends uF.c {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(FF, cF) {
        let IF = arguments.length > 4 ? arguments[4] : void 0;
        const KF = {
          size: "number" === typeof cF ? cF : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: IF,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...cF
        };
        super(FF, bF.e.FragmentUrl, {
          effectWrapper: "number" !== typeof cF && cF.effectWrapper ? void 0 : new bF.e(FF, IF, KF),
          ...KF
        })
      }
      static _Parse(FF, cF, IF, KF) {
        return iF.b.Parse((() => new rF(FF.name, FF.options, cF, FF.renderTargetSamplingMode, FF._engine, FF.reusable)), FF, IF, KF)
      }
    }(() => {
      var FF;
      let cF, IF = uF.c,
        KF = [];
      FF = class extends IF {
        get face() {
          return this._effectWrapper.face
        }
        set face(FF) {
          this._effectWrapper.face = FF
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(FF, cF) {
          let IF = arguments.length > 4 ? arguments[4] : void 0;
          const sF = {
            size: "number" === typeof cF ? cF : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: IF,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...cF
          };
          super(FF, bF.e.FragmentUrl, {
            effectWrapper: "number" !== typeof cF && cF.effectWrapper ? void 0 : new bF.c(FF, IF, sF),
            ...sF
          }), (0, AF.h)(this, KF)
        }
        static _Parse(cF, IF, KF, sF) {
          return iF.b.Parse((() => new FF(cF.name, cF.options, IF, cF.renderTargetSamplingMode, cF._engine, cF.reusable)), cF, KF, sF)
        }
      }, (() => {
        const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(IF[Symbol.metadata] ?? null) : void 0;
        cF = [(0, oF.K)()], (0, AF.f)(FF, null, cF, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: FF => "face" in FF,
            get: FF => FF.face
          },
          metadata: sF
        }, null, KF), sF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sF
        })
      })()
    })();
    var GF = IF(40104),
      kF = IF(43529);

    function QF(FF, cF, IF, KF, sF, AF, iF, bF) {
      const oF = cF.gY();
      return cF.isReady = !1, sF = sF ?? cF.samplingMode, KF = KF ?? cF.type, AF = AF ?? cF.format, iF = iF ?? cF.width, bF = bF ?? cF.height, -1 === KF && (KF = 0), new Promise((rF => {
        const GF = new uF.c("postprocess", FF, null, null, 1, null, sF, oF, !1, void 0, KF, void 0, null, !1, AF);
        GF.externalTextureSamplerBinding = !0;
        const kF = oF.createRenderTargetTexture({
          width: iF,
          height: bF
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: sF,
          type: KF,
          format: AF
        });
        GF.onEffectCreatedObservable.addOnce((FF => {
          FF.executeWhenCompiled((() => {
            GF.onApply = FF => {
              FF._bindTexture("textureSampler", cF), FF.setFloat2("scale", 1, 1)
            }, IF.postProcessManager.directRender([GF], kF, !0), oF.restoreDefaultFramebuffer(), oF._releaseTexture(cF), GF && GF.dispose(), kF._swapAndDie(cF), cF.type = KF, cF.format = 5, cF.isReady = !0, rF(cF)
          }))
        }))
      }))
    }
    async function YF(FF, cF, AF) {
      let iF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        bF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        oF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        rF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(FF) {
        if (FF.isReady()) return;
        if (FF.loadingError) throw new Error(FF.errorObject?.message || `Texture ${FF.name} errored while loading.`);
        const cF = FF.onLoadObservable;
        if (cF) return await new Promise((FF => cF.addOnce((() => FF()))));
        const IF = FF._texture?.onLoadedObservable;
        if (IF) return await new Promise((FF => IF.addOnce((() => FF()))));
        throw new Error(`Cannot determine readiness of texture ${FF.name}.`)
      }(FF);
      const kF = FF.getInternalTexture(),
        QF = FF.is3D || !!kF?.is3D,
        {
          width: YF,
          height: zF
        } = FF.getSize(),
        BF = cF ?? YF,
        JF = AF ?? zF;
      if (oF || QF || function(FF) {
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
        }(FF.textureFormat) || BF !== YF || JF !== zF) {
        if (FF.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${oF?"RTT":"compression"} is not supported.`);
        return await async function(FF, cF, AF, iF, bF) {
          let oF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const rF = FF.vN(),
            GF = rF.gY(),
            kF = FF.getInternalTexture(),
            QF = FF.is3D || !!kF?.is3D;
          let YF;
          if (GF.isWebGPU ? QF ? await IF.e(720).then((() => IF(67232))) : FF.isCube ? await IF.e(721).then((() => IF(67240))) : await IF.e(722).then((() => IF(67249))) : QF ? await IF.e(717).then((() => IF(67212))) : FF.isCube ? await IF.e(718).then((() => IF(67220))) : await IF.e(719).then((() => IF(67229))), QF) YF = new uF.c("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: KF.e.NEAREST_NEAREST_MIPNEAREST,
            engine: GF,
            shaderLanguage: GF.isWebGPU ? 1 : 0
          });
          else if (FF.isCube) {
            const FF = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            YF = new uF.c("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: KF.e.NEAREST_NEAREST_MIPNEAREST,
              engine: GF,
              defines: FF[iF],
              shaderLanguage: GF.isWebGPU ? 1 : 0
            })
          } else YF = new uF.c("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: KF.e.NEAREST_NEAREST_MIPNEAREST,
            engine: GF,
            shaderLanguage: GF.isWebGPU ? 1 : 0
          });
          await new Promise((FF => {
            YF.onEffectCreatedObservable.addOnce((cF => {
              cF.executeWhenCompiled((() => {
                FF(0)
              }))
            }))
          }));
          const zF = new sF.e("temp", {
            width: cF,
            height: AF
          }, rF, !1);
          YF.onApply = function(cF) {
            cF.setTexture("textureSampler", FF), cF.setFloat("lod", bF), cF.setInt("gamma", FF.gammaSpace ? 1 : 0), QF && cF.setFloat("slice", oF)
          };
          try {
            if (zF.renderTarget && kF) {
              const IF = kF.samplingMode;
              0 !== bF ? FF.updateSamplingMode(KF.e.NEAREST_NEAREST_MIPNEAREST) : FF.updateSamplingMode(KF.e.NEAREST_NEAREST), rF.postProcessManager.directRender([YF], zF.renderTarget, !0), FF.updateSamplingMode(IF);
              const sF = await GF.readPixels(0, 0, cF, AF),
                uF = new Uint8Array(sF.buffer, sF.byteOffset, sF.byteLength);
              return GF.unBindFramebuffer(zF.renderTarget), uF
            }
            throw Error("Render to texture failed.")
          } finally {
            zF.dispose(), YF.dispose()
          }
        }(FF, BF, JF, iF, bF, rF)
      }
      let SF = await FF.readPixels(iF, bF);
      if (!SF) throw new Error(`Failed to read pixels from texture ${FF.name}.`);
      if (SF instanceof Float32Array) {
        const FF = new Uint8Array(SF.length);
        let cF = SF.length;
        for (; cF--;) {
          const IF = SF[cF];
          FF[cF] = Math.round(255 * (0, GF.Clamp)(IF))
        }
        SF = FF
      }
      const VF = BF * JF,
        tF = 4 * VF;
      if (SF.length !== tF) {
        const FF = 0 === VF ? 0 : SF.length / VF;
        if (1 === FF || 2 === FF || 3 === FF) {
          const cF = new Uint8Array(tF);
          for (let IF = 0, KF = 0, sF = 0; IF < VF; IF++, sF += 4) {
            const IF = SF[KF++];
            if (1 === FF) {
              cF[sF] = IF, cF[sF + 1] = IF, cF[sF + 2] = IF, cF[sF + 3] = 255;
              continue
            }
            const AF = SF[KF++];
            2 !== FF ? (cF[sF] = IF, cF[sF + 1] = AF, cF[sF + 2] = SF[KF++], cF[sF + 3] = 255) : (cF[sF] = IF, cF[sF + 1] = AF, cF[sF + 2] = 0, cF[sF + 3] = 255)
          }
          return cF
        }
      }
      return SF
    }
    const zF = {
      CreateResizedCopy: function(FF, cF, IF) {
        let AF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const uF = FF.vN(),
          iF = uF.gY(),
          bF = new sF.e("resized" + FF.name, {
            width: cF,
            height: IF
          }, uF, !FF.noMipmap, !0, FF._texture.type, !1, FF.samplingMode, !1);
        bF.wrapU = FF.wrapU, bF.wrapV = FF.wrapV, bF.uOffset = FF.uOffset, bF.vOffset = FF.vOffset, bF.uScale = FF.uScale, bF.vScale = FF.vScale, bF.uAng = FF.uAng, bF.vAng = FF.vAng, bF.wAng = FF.wAng, bF.coordinatesIndex = FF.coordinatesIndex, bF.level = FF.level, bF.anisotropicFilteringLevel = FF.anisotropicFilteringLevel, bF._texture.isReady = !1, FF.wrapU = KF.e.CLAMP_ADDRESSMODE, FF.wrapV = KF.e.CLAMP_ADDRESSMODE;
        const oF = new rF("pass", 1, null, AF ? KF.e.BILINEAR_SAMPLINGMODE : KF.e.NEAREST_SAMPLINGMODE, iF, !1, 0);
        return oF.externalTextureSamplerBinding = !0, oF.onEffectCreatedObservable.addOnce((cF => {
          cF.executeWhenCompiled((() => {
            oF.onApply = function(cF) {
              cF.setTexture("textureSampler", FF)
            };
            const cF = bF.renderTarget;
            cF && (uF.postProcessManager.directRender([oF], cF), iF.unBindFramebuffer(cF), bF.disposeFramebufferObjects(), oF.dispose(), bF.getInternalTexture().isReady = !0)
          }))
        })), bF
      },
      ApplyPostProcess: QF,
      ToHalfFloat: kF.j,
      FromHalfFloat: kF.d,
      GetTextureDataAsync: YF
    }
  },
  56626: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => YF
    });
    var KF = IF(43459),
      sF = IF(43571),
      AF = IF(40097),
      uF = IF(40071),
      iF = IF(43309),
      bF = IF(43467),
      oF = IF(43481),
      rF = IF(40111),
      GF = IF(43364),
      kF = IF(43402),
      QF = IF(56629);
    let YF = (() => {
        var FF;
        let cF, iF, GF, YF, zF, JF, SF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF = [],
          xF = [],
          aF = [],
          qF = [],
          PF = [],
          TF = [],
          dF = [],
          XF = [],
          yF = [],
          lF = [],
          HF = [],
          OF = [],
          UF = [],
          hF = [],
          mF = [],
          nF = [],
          ZF = [],
          jF = [],
          NF = [],
          wF = [],
          EF = [],
          gF = [],
          WF = [],
          vF = [],
          Fc = [],
          cc = [],
          Ic = [],
          Kc = [],
          sc = [];
        return FF = class {
          static get ForceGLSL() {
            return QF.h.ForceGLSL
          }
          static set ForceGLSL(FF) {
            QF.h.ForceGLSL = FF
          }
          static RegisterShaderCodeProcessing(FF, cF) {
            QF.h.RegisterShaderCodeProcessing(FF, cF)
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
            return this.kcF
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.gIF(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(cF, IF, iF, bF, oF, rF) {
            let GF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              kF = arguments.length > 7 ? arguments[7] : void 0,
              YF = arguments.length > 8 ? arguments[8] : void 0,
              zF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              JF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              SF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              VF = arguments.length > 12 ? arguments[12] : void 0,
              tF = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              RF = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              pF = arguments.length > 15 ? arguments[15] : void 0,
              fF = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, KF.h)(this, CF), null), this.uniqueId = (0, KF.h)(this, xF, void 0), this.width = ((0, KF.h)(this, aF), (0, KF.h)(this, qF, -1)), this.height = ((0, KF.h)(this, PF), (0, KF.h)(this, TF, -1)), this.nodeMaterialSource = ((0, KF.h)(this, dF), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, KF.h)(this, XF, void 0), this.clearColor = ((0, KF.h)(this, yF), (0, KF.h)(this, lF, void 0)), this.autoClear = ((0, KF.h)(this, HF), (0, KF.h)(this, OF, !0)), this.forceAutoClearInAlphaMode = ((0, KF.h)(this, UF), (0, KF.h)(this, hF, !1)), this.alphaConstants = ((0, KF.h)(this, mF), (0, KF.h)(this, nF, void 0)), this.animations = ((0, KF.h)(this, ZF), []), this.enablePixelPerfectMode = (0, KF.h)(this, jF, !1), this.forceFullscreenViewport = ((0, KF.h)(this, NF), (0, KF.h)(this, wF, !0)), this.inspectableCustomProperties = (0, KF.h)(this, EF), this.scaleMode = (0, KF.h)(this, gF, 1), this.alwaysForcePOT = ((0, KF.h)(this, WF), (0, KF.h)(this, vF, !1)), this._samples = ((0, KF.h)(this, Fc), (0, KF.h)(this, cc, 1)), this.adaptScaleToCurrentViewport = ((0, KF.h)(this, Ic), (0, KF.h)(this, Kc, !1)), this.doNotSerialize = ((0, KF.h)(this, sc), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new sF.f(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new uF.n(1, 1), this._texelSize = uF.n.Zero(), this.onActivateObservable = new AF.c, this.onSizeChangedObservable = new AF.c, this.onApplyObservable = new AF.c, this.onBeforeRenderObservable = new AF.c, this.onAfterRenderObservable = new AF.c, this.Iw = new AF.c, BF();
            let MF, eF = 1,
              DF = null;
            if (iF && !Array.isArray(iF)) {
              const FF = iF;
              iF = FF.uniforms ?? null, bF = FF.samplers ?? null, eF = FF.size ?? 1, rF = FF.camera ?? null, GF = FF.samplingMode ?? 1, kF = FF.engine, YF = FF.reusable, zF = Array.isArray(FF.defines) ? FF.defines.join("\n") : FF.defines ?? null, JF = FF.textureType ?? 0, SF = FF.vertexUrl ?? "postprocess", VF = FF.indexParameters, tF = FF.blockCompilation ?? !1, RF = FF.textureFormat ?? 5, pF = FF.shaderLanguage ?? 0, DF = FF.uniformBuffers ?? null, fF = FF.extraInitializations, MF = FF.effectWrapper
            } else oF && (eF = "number" === typeof oF ? oF : {
              width: oF.width,
              height: oF.height
            });
            if (this._useExistingThinPostProcess = !!MF, this._effectWrapper = MF ?? new QF.h({
                name: cF,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: IF,
                engine: kF || rF?.vN().gY(),
                uniforms: iF,
                samplers: bF,
                uniformBuffers: DF,
                defines: zF,
                vertexUrl: SF,
                indexParameters: VF,
                blockCompilation: !0,
                shaderLanguage: pF,
                extraInitializations: void 0
              }), this.name = cF, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != rF ? (this.kcF = rF, this._scene = rF.vN(), rF.attachPostProcess(this), this._engine = this._scene.gY(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : kF && (this._engine = kF, this._engine.postProcesses.push(this)), this._options = eF, this.renderTargetSamplingMode = GF || 1, this._reusable = YF || !1, this._textureType = JF, this._textureFormat = RF, this._shaderLanguage = pF || 0, this._samplers = bF || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = IF, this._vertexUrl = SF, this._parameters = iF || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = DF || [], this._indexParameters = VF, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const cF = [];
              this._gatherImports(this._engine.isWebGPU && !FF.ForceGLSL, cF), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(tF, zF, fF, cF)
            }
          }
          _gatherImports() {
            let FF = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? FF.push(Promise.all([IF.e(716).then((() => IF(67192)))])) : FF.push(Promise.all([IF.e(705).then((() => IF(67034)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          gY() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(FF) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = FF, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new sF.f(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              KF = arguments.length > 3 ? arguments[3] : void 0,
              sF = arguments.length > 4 ? arguments[4] : void 0,
              AF = arguments.length > 5 ? arguments[5] : void 0,
              uF = arguments.length > 6 ? arguments[6] : void 0,
              iF = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(FF, cF, IF, KF, sF, AF, uF, iF), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(FF, cF) {
            let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let sF = 0; sF < this._textureCache.length; sF++)
              if (this._textureCache[sF].texture.width === FF.width && this._textureCache[sF].texture.height === FF.height && this._textureCache[sF].postProcessChannel === IF && this._textureCache[sF].texture._generateDepthBuffer === cF.generateDepthBuffer && this._textureCache[sF].texture.samples === cF.samples) return this._textureCache[sF].texture;
            const KF = this._engine.createRenderTargetTexture(FF, cF);
            return this._textureCache.push({
              texture: KF,
              postProcessChannel: IF,
              lastUsedRenderId: -1
            }), KF
          }
          _flushTextureCache() {
            const FF = this._renderId;
            for (let cF = this._textureCache.length - 1; cF >= 0; cF--)
              if (FF - this._textureCache[cF].lastUsedRenderId > 100) {
                let FF = !1;
                for (let IF = 0; IF < this._textures.length; IF++)
                  if (this._textures.data[IF] === this._textureCache[cF].texture) {
                    FF = !0;
                    break
                  } FF || (this._textureCache[cF].texture.dispose(), this._textureCache.splice(cF, 1))
              }
          }
          resize(FF, cF) {
            let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = FF, this.height = cF;
            let AF = null;
            if (IF)
              for (let bF = 0; bF < IF._postProcesses.length; bF++)
                if (null !== IF._postProcesses[bF]) {
                  AF = IF._postProcesses[bF];
                  break
                } const uF = {
                width: this.width,
                height: this.height
              },
              iF = {
                generateMipMaps: KF,
                generateDepthBuffer: sF || AF === this,
                generateStencilBuffer: (sF || AF === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(uF, iF, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(uF, iF, 1)), this._texelSize.gIF(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let FF;
            if (this._shareOutputWithPostProcess) FF = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) FF = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let cF;
              FF = this.inputTexture;
              for (let IF = 0; IF < this._textureCache.length; IF++)
                if (this._textureCache[IF].texture === FF) {
                  cF = this._textureCache[IF];
                  break
                } cF && (cF.lastUsedRenderId = this._renderId)
            }
            return FF
          }
          activate(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              IF = arguments.length > 2 ? arguments[2] : void 0;
            const KF = null === FF || void 0 !== FF.cameraRigMode ? FF || this.kcF : null,
              sF = KF?.vN() ?? FF,
              AF = sF.gY(),
              uF = AF.getCaps().maxTextureSize,
              iF = (cF ? cF.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              bF = (cF ? cF.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let oF = this._options.width || iF,
              rF = this._options.height || bF;
            const GF = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let QF = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const FF = AF.currentViewport;
                FF && (oF *= FF.width, rF *= FF.height)
              }(GF || this.alwaysForcePOT) && (this._options.width || (oF = AF.needPOTTextures ? (0, kF.d)(oF, uF, this.scaleMode) : oF), this._options.height || (rF = AF.needPOTTextures ? (0, kF.d)(rF, uF, this.scaleMode) : rF)), this.width === oF && this.height === rF && (QF = this._getTarget()) || this.resize(oF, rF, KF, GF, IF), this._textures.forEach((FF => {
                FF.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(FF, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return QF || (QF = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.gIF(iF / oF, bF / rF), this._engine.bindFramebuffer(QF, 0, iF, bF, this.forceFullscreenViewport)) : (this._scaleRatio.gIF(1, 1), this._engine.bindFramebuffer(QF, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(KF), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : sF.clearColor, sF._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), QF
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
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.gY().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), FF = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", FF?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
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
            let cF;
            if (FF = FF || this.kcF, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (cF = this._parentContainer.postProcesses.indexOf(this), cF > -1 && this._parentContainer.postProcesses.splice(cF, 1), this._parentContainer = null), cF = this._engine.postProcesses.indexOf(this), -1 !== cF && this._engine.postProcesses.splice(cF, 1), this.Iw.notifyObservers(), FF) {
              if (FF.detachPostProcess(this), cF = FF._postProcesses.indexOf(this), 0 === cF && FF._postProcesses.length > 0) {
                const FF = this.kcF._getFirstPostProcess();
                FF && FF.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const FF = oF.b.Serialize(this),
              cF = this.getCamera() || this._scene && this._scene.activeCamera;
            return FF.customType = "BABYLON." + this.getClassName(), FF.cameraId = cF ? cF.id : null, FF.reusable = this._reusable, FF.textureType = this._textureType, FF.fragmentUrl = this._fragmentUrl, FF.parameters = this._parameters, FF.samplers = this._samplers, FF.uniformBuffers = this._uniformBuffers, FF.options = this._options, FF.defines = this._postProcessDefines, FF.textureFormat = this._textureFormat, FF.vertexUrl = this._vertexUrl, FF.indexParameters = this._indexParameters, FF
          }
          clone() {
            const cF = this.serialize();
            cF._engine = this._engine, cF.cameraId = null;
            const IF = FF.Parse(cF, this._scene, "");
            return IF ? (IF.onActivateObservable = this.onActivateObservable.clone(), IF.onSizeChangedObservable = this.onSizeChangedObservable.clone(), IF.onApplyObservable = this.onApplyObservable.clone(), IF.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), IF.onAfterRenderObservable = this.onAfterRenderObservable.clone(), IF._prePassEffectConfiguration = this._prePassEffectConfiguration, IF) : null
          }
          static Parse(FF, cF, IF) {
            const KF = (0, rF.e)(FF.customType);
            if (!KF || !KF._Parse) return null;
            const sF = cF ? cF.getCameraById(FF.cameraId) : null;
            return KF._Parse(FF, sF, cF, IF)
          }
          static _Parse(cF, IF, KF, sF) {
            return oF.b.Parse((() => new FF(cF.name, cF.fragmentUrl, cF.parameters, cF.samplers, cF.options, IF, cF.renderTargetSamplingMode, cF._engine, cF.reusable, cF.defines, cF.textureType, cF.vertexUrl, cF.indexParameters, !1, cF.textureFormat)), cF, KF, sF)
          }
        }, (() => {
          const IF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cF = [(0, bF.K)()], iF = [(0, bF.K)()], GF = [(0, bF.K)()], YF = [(0, bF.K)()], zF = [(0, bF.K)()], JF = [(0, bF.o)()], SF = [(0, bF.K)()], VF = [(0, bF.K)()], tF = [(0, bF.K)()], RF = [(0, bF.K)()], pF = [(0, bF.K)()], fF = [(0, bF.K)()], MF = [(0, bF.K)()], eF = [(0, bF.K)()], DF = [(0, bF.K)("samples")], LF = [(0, bF.K)()], (0, KF.f)(FF, null, iF, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: FF => "name" in FF,
              get: FF => FF.name
            },
            metadata: IF
          }, null, CF), (0, KF.f)(FF, null, tF, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "alphaMode" in FF,
              get: FF => FF.alphaMode
            },
            metadata: IF
          }, null, CF), (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: FF => "uniqueId" in FF,
              get: FF => FF.uniqueId,
              set: (FF, cF) => {
                FF.uniqueId = cF
              }
            },
            metadata: IF
          }, xF, aF), (0, KF.f)(null, null, GF, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: FF => "width" in FF,
              get: FF => FF.width,
              set: (FF, cF) => {
                FF.width = cF
              }
            },
            metadata: IF
          }, qF, PF), (0, KF.f)(null, null, YF, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: FF => "height" in FF,
              get: FF => FF.height,
              set: (FF, cF) => {
                FF.height = cF
              }
            },
            metadata: IF
          }, TF, dF), (0, KF.f)(null, null, zF, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "renderTargetSamplingMode" in FF,
              get: FF => FF.renderTargetSamplingMode,
              set: (FF, cF) => {
                FF.renderTargetSamplingMode = cF
              }
            },
            metadata: IF
          }, XF, yF), (0, KF.f)(null, null, JF, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "clearColor" in FF,
              get: FF => FF.clearColor,
              set: (FF, cF) => {
                FF.clearColor = cF
              }
            },
            metadata: IF
          }, lF, HF), (0, KF.f)(null, null, SF, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: FF => "autoClear" in FF,
              get: FF => FF.autoClear,
              set: (FF, cF) => {
                FF.autoClear = cF
              }
            },
            metadata: IF
          }, OF, UF), (0, KF.f)(null, null, VF, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "forceAutoClearInAlphaMode" in FF,
              get: FF => FF.forceAutoClearInAlphaMode,
              set: (FF, cF) => {
                FF.forceAutoClearInAlphaMode = cF
              }
            },
            metadata: IF
          }, hF, mF), (0, KF.f)(null, null, RF, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: FF => "alphaConstants" in FF,
              get: FF => FF.alphaConstants,
              set: (FF, cF) => {
                FF.alphaConstants = cF
              }
            },
            metadata: IF
          }, nF, ZF), (0, KF.f)(null, null, pF, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "enablePixelPerfectMode" in FF,
              get: FF => FF.enablePixelPerfectMode,
              set: (FF, cF) => {
                FF.enablePixelPerfectMode = cF
              }
            },
            metadata: IF
          }, jF, NF), (0, KF.f)(null, null, fF, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: FF => "forceFullscreenViewport" in FF,
              get: FF => FF.forceFullscreenViewport,
              set: (FF, cF) => {
                FF.forceFullscreenViewport = cF
              }
            },
            metadata: IF
          }, wF, EF), (0, KF.f)(null, null, MF, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "scaleMode" in FF,
              get: FF => FF.scaleMode,
              set: (FF, cF) => {
                FF.scaleMode = cF
              }
            },
            metadata: IF
          }, gF, WF), (0, KF.f)(null, null, eF, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: FF => "alwaysForcePOT" in FF,
              get: FF => FF.alwaysForcePOT,
              set: (FF, cF) => {
                FF.alwaysForcePOT = cF
              }
            },
            metadata: IF
          }, vF, Fc), (0, KF.f)(null, null, DF, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: FF => "_samples" in FF,
              get: FF => FF._samples,
              set: (FF, cF) => {
                FF._samples = cF
              }
            },
            metadata: IF
          }, cc, Ic), (0, KF.f)(null, null, LF, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: FF => "adaptScaleToCurrentViewport" in FF,
              get: FF => FF.adaptScaleToCurrentViewport,
              set: (FF, cF) => {
                FF.adaptScaleToCurrentViewport = cF
              }
            },
            metadata: IF
          }, Kc, sc), IF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: IF
          })
        })(), FF
      })(),
      zF = !1;

    function BF() {
      zF || (zF = !0, GF.e.prototype.setTextureFromPostProcess = function(FF, cF, IF) {
        let KF = null;
        cF && (cF._forcedOutputTexture ? KF = cF._forcedOutputTexture : cF._textures.data[cF._currentRenderTextureInd] && (KF = cF._textures.data[cF._currentRenderTextureInd])), this._bindTexture(FF, KF?.texture ?? null, IF)
      }, GF.e.prototype.setTextureFromPostProcessOutput = function(FF, cF, IF) {
        this._bindTexture(FF, cF?._outputTexture?.texture ?? null, IF)
      }, iF.d.prototype.setTextureFromPostProcess = function(FF, cF) {
        this._engine.setTextureFromPostProcess(this._samplers[FF], cF, FF)
      }, iF.d.prototype.setTextureFromPostProcessOutput = function(FF, cF) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[FF], cF, FF)
      }, (0, rF.i)("BABYLON.PostProcess", YF))
    }
  },
  56650: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF,
      e: () => AF
    });
    var KF = IF(56629),
      sF = IF(40093);
    class AF extends KF.h {
      _gatherImports(FF, cF) {
        FF ? (this._webGPUReady = !0, cF.push(Promise.all([IF.e(723).then((() => IF(67257)))]))) : cF.push(Promise.all([IF.e(724).then((() => IF(67263)))])), super._gatherImports(FF, cF)
      }
      constructor(FF) {
        let cF = arguments.length > 2 ? arguments[2] : void 0;
        const IF = {
          name: FF,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || sF.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: AF.FragmentUrl,
          ...cF
        };
        IF.engine || (IF.engine = sF.e.LastCreatedEngine), super(IF)
      }
    }
    AF.FragmentUrl = "pass";
    class uF extends KF.h {
      _gatherImports(FF, cF) {
        FF ? (this._webGPUReady = !0, cF.push(Promise.all([IF.e(725).then((() => IF(67272)))]))) : cF.push(Promise.all([IF.e(726).then((() => IF(67275)))])), super._gatherImports(FF, cF)
      }
      constructor(FF) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: FF,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || sF.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: uF.FragmentUrl,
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
    uF.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);