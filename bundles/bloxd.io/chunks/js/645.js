export const id = 645;
export const ids = [645];
export const modules = {
  55482: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Re
    });
    var Be = Pe(39579),
      fe = Pe(39549),
      Ee = Pe(43489),
      Ne = Pe(43152),
      Qe = Pe(42944),
      Fe = Pe(41287),
      ge = Pe(43134),
      Ue = Pe(43163),
      Ke = Pe(39564),
      ke = Pe(42909),
      ie = Pe(43112),
      de = Pe(43197);
    class me {
      get renderList() {
        return this._renderList
      }
      set renderList(ee) {
        this._renderList !== ee && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ee && (this._unObserveRenderList = (0, Ke.f)(ee, this._renderListHasChanged)), this._renderList = ee)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(ee) {
        ee !== this._disableImageProcessing && (this._disableImageProcessing = ee, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ee) {
        this._disableDepthPrePass = ee, this._renderingManager.disableDepthPrePass = ee
      }
      get name() {
        return this._name
      }
      set name(ee) {
        if (this._name !== ee) {
          if (this._name = ee, this._sceneUBOs)
            for (let ee = 0; ee < this._sceneUBOs.length; ++ee) this._sceneUBOs[ee].name = `Scene ubo #${ee} for ${this.name}`;
          if (this._scene)
            for (let ee = 0; ee < this._renderPassIds.length; ++ee) {
              const Me = this._renderPassIds[ee];
              this._engine._renderPassNames[Me] = `${this._name}#${ee}`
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
      setMaterialForRendering(ee, Me) {
        let Pe;
        Pe = Array.isArray(ee) ? ee : [ee];
        for (let Be = 0; Be < Pe.length; ++Be)
          for (let ee = 0; ee < this.options.numPasses; ++ee) {
            let fe = Pe[Be];
            Pe[Be].pW && (fe = Pe[Be].Bge), fe.setMaterialForRenderPass(this._renderPassIds[ee], void 0 !== Me ? Array.isArray(Me) ? Me[ee] : Me : void 0)
          }
      }
      _freezeActiveMeshes(ee) {
        this._freezeActiveMeshesCancel = (0, ke.i)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ee)
            for (let ee = 0; ee < this._activeMeshes.length; ee++) this._activeMeshes.data[ee]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ee, Me) => {
          this._freezeActiveMeshesCancel = null, Me ? (Fe.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ee && Fe.d.Error(ee)) : (Fe.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ee && (Fe.d.Error(ee), ee.stack && Fe.d.Error(ee.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ee = 0; ee < this._activeMeshes.length; ee++) this._activeMeshes.data[ee]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ee, Me, Pe) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ee, Me) => {
          const Pe = this._renderList ? this._renderList.length : 0;
          if (0 === Me && Pe > 0 || 0 === Pe)
            for (const Be of this._scene.meshes) Be._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new Be.d, this.onAfterRenderObservable = new Be.d, this.onBeforeRenderingManagerRenderObservable = new Be.d, this.onAfterRenderingManagerRenderObservable = new Be.d, this.onInitRenderingObservable = new Be.d, this.onFinishRenderingObservable = new Be.d, this.onFastPathRenderObservable = new Be.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new ie.g(256), this._activeBoundingBoxes = new ie.g(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ee, this._scene = Me, this._engine = this._scene.xd(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Pe
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Ue.d(Me), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ee of this._scene.lights) ee.getTypeID() === de.e.LIGHTTYPEID_CLUSTERED_CONTAINER && ee.isSupported && ee._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let ee = 0; ee < this.options.numPasses; ++ee) this._engine.releaseRenderPassId(this._renderPassIds[ee]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let ee = 0; ee < this.options.numPasses; ++ee) this._renderPassIds[ee] = this._engine.createRenderPassId(`${this.name}#${ee}`)
      }
      _createSceneUBO(ee, Me) {
        const Pe = this._scene.xd(),
          Be = new ge.c(Pe, void 0, Me, ee, void 0, !1);
        return Be.addUniform("viewProjection", 16), Me && Be.addUniform("viewProjectionR", 16), Be.addUniform("view", 16), Be.addUniform("projection", 16), Be.addUniform("vEyePosition", 4), Be.addUniform("inverseProjection", 16), Be
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ee = this._engine._currentRenderTarget,
          Me = !(!ee || !ee.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ee = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ee} for ${this.name}`, Me)), this._sceneUBOIsMultiview.push(Me)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Me && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Me), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Me);
        const Pe = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Pe.unbindEffect(), Pe
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(ee) {
        this._refreshRate = ee, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(ee, Me) {
        this.prepareRenderList(), this.initRender(ee, Me);
        const Pe = this._checkReadiness();
        return this.finishRender(), Pe
      }
      prepareRenderList() {
        const ee = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Me = 0; Me < this._waitingRenderList.length; Me++) {
              const Pe = this._waitingRenderList[Me],
                Be = ee.getMeshById(Pe);
              Be && this.renderList.push(Be)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ee = this._scene.meshes;
          for (let Me = 0; Me < ee.length; Me++) {
            const Pe = ee[Me];
            this.renderListPredicate(Pe) && this.renderList.push(Pe)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ee, Me) {
        const Pe = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Pe && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Pe.getViewMatrix(), Pe.getProjectionMatrix(!0)), this._scene._activeCamera = Pe, this._engine.setViewport(Pe.rigParent ? Pe.rigParent.viewport : Pe.viewport, ee, Me)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ee = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ee.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ee._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ee.activeCamera && ee.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ee.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ee], this.onBeforeRenderObservable.notifyObservers(ee);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ee);
        else {
          const Me = this._prepareRenderingManager(ee),
            Pe = this._scene.getOutlineRenderer?.(),
            Be = Pe?.enabled;
          Pe && (Pe.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ee), this._renderingManager.render(this.customRenderFunction, Me, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ee), Pe && (Pe.enabled = Be)
        }
        Me || this.onAfterRenderObservable.notifyObservers(ee), this._engine.currentRenderPassId = Pe
      }
      _checkReadiness() {
        const ee = this._scene,
          Me = this._engine.currentRenderPassId;
        let Pe = !0;
        ee.getViewMatrix() || ee.updateTransformMatrix();
        const Be = this.options.numPasses;
        for (let fe = 0; fe < Be && Pe; fe++) {
          const Me = this.renderList ? this.renderList : ee.frameGraph ? ee.meshes : ee.getActiveMeshes().data,
            Ee = this.renderList || ee.frameGraph ? Me.length : ee.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[fe], this.onBeforeRenderObservable.notifyObservers(fe);
          let Ne = null,
            Qe = Ee;
          this.getCustomRenderList && (Ne = this.getCustomRenderList(fe, Me, Ee), Ne && (Qe = Ne.length)), Ne || (Ne = Me), this.options.doNotChangeAspectRatio || ee.updateTransformMatrix(!0);
          for (let ee = 0; ee < Qe && Pe; ++ee) {
            const Me = Ne[ee];
            if (!Me.isEnabled() || Me.isBlocked || !Me.isVisible || !Me.aJ) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Me, this.refreshRate, !0)) {
                Pe = !1;
                continue
              }
            } else if (!Me.isReady(!0)) {
              Pe = !1;
              continue
            }
            let Be = Me._edgesRenderer,
              fe = Me.hasThinInstances;
            if (Me.pW) {
              const ee = Me.Bge;
              ee.edgesShareWithInstances && ee._edgesRenderer?.isEnabled && (Be = ee._edgesRenderer, fe = !0)
            } else Me.Pge && Me.edgesShareWithInstances && (fe = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && Be?.isEnabled && (Be.isReady(fe) || (Pe = !1))
          }
          if (this.renderParticles && ee.particlesEnabled) {
            const Me = this.particleSystemList || ee.GJ;
            for (const ee of Me) ee.isReady() || (Pe = !1)
          }
          if (this.renderSprites && ee.spritesEnabled) {
            const Me = this.spriteManagerList || ee.spriteManagers;
            if (Me)
              for (const Be of Me) ee.activeCamera && 0 === (Be.layerMask & ee.activeCamera.layerMask) || Be.isReady && !Be.isReady() && (Pe = !1)
          }
          this.onAfterRenderObservable.notifyObservers(fe), Be > 1 && (ee.incrementRenderId(), ee.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Me, Pe
      }
      _prepareRenderingManager() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = this._scene;
        let Be, fe, Ee = null;
        const Ne = this.renderList ? this.renderList : Pe.frameGraph ? Pe.meshes : Pe.getActiveMeshes().data,
          Qe = this.renderList || Pe.frameGraph ? Ne.length : Pe.getActiveMeshes().length;
        if (this.getCustomRenderList && (Ee = this.getCustomRenderList(ee, Ne, Qe)), Ee) Be = Ee.length, fe = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Me && !this._engine.isWebGPU) return Ne;
          this._defaultRenderListPrepared = !0, Ee = Ne, Be = Qe, fe = !this.renderList || this.forceLayerMaskCheck
        }
        const Fe = Pe.activeCamera,
          ge = this.cameraForLOD ?? Fe,
          Ue = Pe.getBoundingBoxRenderer?.();
        if (Pe._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Ue) {
            Ue.reset();
            for (let ee = 0; ee < this._activeBoundingBoxes.length; ee++) {
              const Me = this._activeBoundingBoxes.data[ee];
              Ue.renderList.push(Me)
            }
          }
          return Ee
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Ue && Ue.reset(), this.renderMeshes) {
          const ee = Pe.getRenderId(),
            Me = Pe.getFrameId();
          for (let Ne = 0; Ne < Be; Ne++) {
            const Be = Ee[Ne];
            if (Be && !Be.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(Be, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!Be.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Ee, Ne;
              if (ge) {
                const ee = Be._internalAbstractMeshDataInfo._currentLOD.get(ge);
                ee && ee[1] === Me ? Ee = ee[0] : (Ee = Pe.customLODSelector ? Pe.customLODSelector(Be, ge) : Be.getLOD(ge), ee ? (ee[0] = Ee, ee[1] = Me) : Be._internalAbstractMeshDataInfo._currentLOD.set(ge, [Ee, Me]))
              } else Ee = Be;
              if (!Ee) continue;
              if (Ee !== Be && 0 !== Ee.billboardMode && Ee.computeWorldMatrix(), Ee._preActivateForIntermediateRendering(ee), Ne = !(!fe || !Fe) && 0 === (Be.layerMask & Fe.layerMask), Be.isEnabled() && Be.isVisible && Be.aJ && !Ne) {
                if (this._activeMeshes.push(Be), Ee._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Ee !== Be && Ee._activate(ee, !0), this.enableBoundingBoxRendering && Ue && Ue._preActiveMesh(Be), Be._activate(ee, !0) && Be.aJ.length) {
                  Be.pW ? Be._internalAbstractMeshDataInfo._actAsRegularMesh && (Ee = Be) : Ee._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Ee._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Pe._prepareSkeleton(Ee);
                  for (let ee = 0; ee < Ee.aJ.length; ee++) {
                    const Me = Ee.aJ[ee];
                    this.enableBoundingBoxRendering && Ue && Ue._evaluateSubMesh(Be, Me), this._renderingManager.dispatch(Me, Ee)
                  }
                }
                Be._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Ue && Me)
          for (let Ke = 0; Ke < Ue.renderList.length; Ke++) {
            const ee = Ue.renderList.data[Ke];
            this._activeBoundingBoxes.push(ee)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ee = this.particleSystemList || Pe.GJ;
          for (let Me = 0; Me < ee.length; Me++) {
            const Pe = ee[Me],
              Be = Pe.emitter;
            Pe.isStarted() && Be && (!Be.position || Be.isEnabled()) && this._renderingManager.dispatchParticles(Pe)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Ee
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ee, Me, Pe, Be)
      }
      setRenderingAutoClearDepthStencil(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ee, Me, Pe, Be), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ee = new me(this.name, this._scene, this.options);
        return this.renderList && (ee.renderList = this.renderList.slice(0)), ee
      }
      dispose() {
        const ee = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Me = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Pe = 0; Pe < Me; Pe++) {
          const Me = ee[Pe];
          Me && void 0 !== Me.getMaterialForRenderPass(this.renderPassId) && Me.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Pe of this._sceneUBOs) Pe.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === me.REFRESHRATE_RENDER_ONCE && (this.refreshRate = me.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    me.REFRESHRATE_RENDER_ONCE = 0, me.REFRESHRATE_RENDER_ONEVERYFRAME = 1, me.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Oe = Pe(42895);
    class Re extends Ee.d {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(ee) {
        this._objectRenderer.renderListPredicate = ee
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(ee) {
        this._objectRenderer.renderList = ee
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(ee) {
        this._objectRenderer.particleSystemList = ee
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(ee) {
        this._objectRenderer.getCustomRenderList = ee
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(ee) {
        this._objectRenderer.renderParticles = ee
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(ee) {
        this._objectRenderer.renderSprites = ee
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(ee) {
        this._objectRenderer.enableBoundingBoxRendering = ee
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(ee) {
        this._objectRenderer.enableOutlineRendering = ee
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(ee) {
        this._objectRenderer.forceLayerMaskCheck = ee
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(ee) {
        this._objectRenderer.activeCamera = ee
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(ee) {
        this._objectRenderer.cameraForLOD = ee
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(ee) {
        this._objectRenderer.disableImageProcessing = ee
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(ee) {
        this._objectRenderer.customIsReadyFunction = ee
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(ee) {
        this._objectRenderer.customRenderFunction = ee
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(ee) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(ee)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(ee) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ee)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(ee) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ee)
      }
      set onClear(ee) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(ee)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(ee) {
        this._objectRenderer._waitingRenderList = ee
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
      setMaterialForRendering(ee, Me) {
        this._objectRenderer.setMaterialForRendering(ee, Me)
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
      set boundingBoxSize(ee) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(ee)) return;
        this._boundingBoxSize = ee;
        const Me = this.oW();
        Me && Me.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ee, Me, Pe) {
        let Ne, Qe, ge = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ue = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ke = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          ke = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          ie = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Ee.d.TRILINEAR_SAMPLINGMODE,
          de = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Oe = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Re = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          ue = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Ze = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          Se = arguments.length > 13 ? arguments[13] : void 0,
          re = arguments.length > 14 ? arguments[14] : void 0,
          Ie = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          De = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          be = !0,
          ve = !1;
        if ("object" === typeof ge) {
          const ee = ge;
          ge = !!ee.generateMipMaps, Ue = ee.doNotChangeAspectRatio ?? !0, Ke = ee.type ?? 0, ke = !!ee.isCube, ie = ee.samplingMode ?? Ee.d.TRILINEAR_SAMPLINGMODE, de = ee.generateDepthBuffer ?? !0, Oe = !!ee.generateStencilBuffer, Re = !!ee.isMulti, ue = ee.format ?? 5, Ze = !!ee.delayAllocation, Se = ee.samples, re = ee.creationFlags, Ie = !!ee.noColorAttachment, De = !!ee.useSRGBBuffer, Ne = ee.colorAttachment, be = ee.gammaSpace ?? be, Qe = ee.existingObjectRenderer, ve = !!ee.enableClusteredLights
        }
        if (super(null, Pe, !ge, void 0, ie, void 0, void 0, void 0, void 0, ue), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new Be.d, this.onAfterUnbindObservable = new Be.d, this.onClearObservable = new Be.d, this.onResizeObservable = new Be.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = fe.v.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Pe = this.oW())) return;
        const ne = this.oW().xd();
        this._gammaSpace = be, this._coordinatesMode = Ee.d.PROJECTION_MODE, this.name = ee, this.isRenderTarget = !0, this._initialSizeParameter = Me, this._dontDisposeObjectRenderer = !!Qe, this._processSizeParameter(Me), this._objectRenderer = Qe ?? new me(ee, Pe, {
          numPasses: ke ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Ue,
          enableClusteredLights: ve
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ee = this._scene;
          if (!this._disableEngineStages)
            for (const Me of ee._beforeRenderTargetClearStage) Me.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ne) : this.skipInitialClear || ne.clear(this.clearColor ?? ee.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ee.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Me of ee._beforeRenderTargetDrawStage) Me.action(this, this._currentFaceIndex, this._currentLayer);
          ne._debugPushGroup && ne._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (ne._debugPopGroup && ne._debugPopGroup(), !this._disableEngineStages)
            for (const Me of this._scene._afterRenderTargetDrawStage) Me.action(this, this._currentFaceIndex, this._currentLayer);
          const ee = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Me of this._scene._afterRenderTargetPostProcessStage) Me.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ee), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), ne) : Fe.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ne) : this.skipInitialClear || ne.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = ne.onResizeObservable.add((() => {})), this._generateMipMaps = !!ge, this._doNotChangeAspectRatio = Ue, Re || (this._renderTargetOptions = {
          generateMipMaps: ge,
          type: Ke,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: de,
          generateStencilBuffer: Oe,
          samples: Se,
          creationFlags: re,
          noColorAttachment: Ie,
          useSRGBBuffer: De,
          colorAttachment: Ne,
          label: this.name
        }, this.samplingMode === Ee.d.NEAREST_SAMPLINGMODE && (this.wrapU = Ee.d.CLAMP_ADDRESSMODE, this.wrapV = Ee.d.CLAMP_ADDRESSMODE), Ze || (ke ? (this._renderTarget = Pe.xd().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Ee.d.INVCUBIC_MODE, this._textureMatrix = fe.e.Identity()) : this._renderTarget = Pe.xd().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== Se && (this.samples = Se)))
      }
      createDepthStencilTexture() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Ee = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ee, Me, Pe, Be, fe, Ee)
      }
      _processSizeParameter(ee) {
        if (ee.ratio) {
          this._sizeRatio = ee.ratio;
          const Me = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Me.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Me.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = ee
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(ee) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(ee))
      }
      addPostProcess(ee) {
        if (!this._postProcessManager) {
          const ee = this.oW();
          if (!ee) return;
          this._postProcessManager = new Ne.c(ee), this._postProcesses = new Array
        }
        this._postProcesses.push(ee), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (ee)
            for (const ee of this._postProcesses) ee.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(ee) {
        if (!this._postProcesses) return;
        const Me = this._postProcesses.indexOf(ee); - 1 !== Me && (this._postProcesses.splice(Me, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(ee) {
        this._objectRenderer.refreshRate = ee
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
        const ee = this._size.layers;
        if (ee) return ee;
        const Me = this._size.depth;
        return Me || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ee) {
        const Me = Math.max(1, this.getRenderSize() * ee);
        this.resize(Me)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ee) {
        const Me = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Pe = this.oW();
        Pe && (this._processSizeParameter(ee), this._renderTarget = Me ? Pe.xd().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Pe.xd().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ee, Me)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Pe(55493))).then((ee => this._dumpTools = ee))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ee = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ee
      }
      _render() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = this.oW();
        if (!Pe) return;
        void 0 !== this.useCameraPostProcesses && (ee = this.useCameraPostProcesses);
        const Be = Pe.xd();
        if (Be._debugPushGroup && Be._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let fe = 0; fe < 6; fe++) this._renderToTarget(fe, ee, Me), Pe.incrementRenderId(), Pe.resetCachedMaterial();
          else this._renderToTarget(0, ee, Me);
        else
          for (let fe = 0; fe < this.getRenderLayers(); fe++) this._renderToTarget(0, ee, Me, fe), Pe.incrementRenderId(), Pe.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), Be._debugPopGroup && Be._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ee, Me) {
        const Pe = ee * Me,
          Be = (0, Qe.n)(Pe + 16384 / (128 + Pe));
        return Math.min((0, Qe.d)(ee), Be)
      }
      _bindFrameBuffer() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Pe = this.oW();
        if (!Pe) return;
        const Be = Pe.xd();
        this._renderTarget && Be.bindFramebuffer(this._renderTarget, this.isCube ? ee : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Me)
      }
      _unbindFrameBuffer(ee, Me) {
        this._renderTarget && ee.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Me)
        }))
      }
      _prepareFrame(ee, Me, Pe, Be) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Me, Pe) : Be && ee.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Me, Pe)
      }
      _renderToTarget(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const fe = this.oW();
        if (!fe) return;
        const Ee = fe.xd();
        this._currentFaceIndex = ee, this._currentLayer = Be, this._currentUseCameraPostProcess = Me, this._currentDumpForDebug = Pe, this._prepareFrame(fe, ee, Be, Me), this._objectRenderer.render(ee + Be, !0), this._unbindFrameBuffer(Ee, ee), this._texture && this.isCube && 5 === ee && Ee.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ee, Me, Pe, Be)
      }
      setRenderingAutoClearDepthStencil(ee, Me) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ee, Me)
      }
      clone() {
        const ee = this.getSize(),
          Me = new Re(this.name, ee, this.oW(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Me.hasAlpha = this.hasAlpha, Me.level = this.level, Me.coordinatesMode = this.coordinatesMode, this.renderList && (Me.renderList = this.renderList.slice(0)), Me
      }
      serialize() {
        if (!this.name) return null;
        const ee = super.serialize();
        if (ee.renderTargetSize = this.getRenderSize(), ee.renderList = [], this.renderList)
          for (let Me = 0; Me < this.renderList.length; Me++) ee.renderList.push(this.renderList[Me].id);
        return ee
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.oW().xd().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ee = this.oW();
        if (!ee) return;
        let Me = ee.customRenderTargets.indexOf(this);
        Me >= 0 && ee.customRenderTargets.splice(Me, 1);
        for (const Pe of ee.cameras) Me = Pe.customRenderTargets.indexOf(this), Me >= 0 && Pe.customRenderTargets.splice(Me, 1);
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
    Re.REFRESHRATE_RENDER_ONCE = me.REFRESHRATE_RENDER_ONCE, Re.REFRESHRATE_RENDER_ONEVERYFRAME = me.REFRESHRATE_RENDER_ONEVERYFRAME, Re.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = me.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Re.prototype, "noPrePassRenderer") || Object.defineProperty(Re.prototype, "noPrePassRenderer", (0, Oe.f)("RenderTargetTexture", "noPrePassRenderer"))
  },
  55468: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge,
      e: () => Ue
    });
    var Be = Pe(43146),
      fe = Pe(40608),
      Ee = Pe(39579),
      Ne = Pe(42867),
      Qe = Pe(43322);
    const Fe = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class ge {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fe;
        this._fullscreenViewport = new fe.b(0, 0, 1, 1);
        const Pe = Me.positions ?? Fe.positions,
          Ee = Me.indices ?? Fe.indices;
        this.engine = ee, this._vertexBuffers = {
          [Be.k.PositionKind]: new Be.k(ee, Pe, Be.k.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ee.createIndexBuffer(Ee), this._indexBufferLength = Ee.length, this._onContextRestoredObserver = ee.Td.add((() => {
          this._indexBuffer = ee.createIndexBuffer(Ee);
          for (const ee in this._vertexBuffers) {
            this._vertexBuffers[ee]._rebuild()
          }
        }))
      }
      setViewport() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(ee)
      }
      bindBuffers(ee) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, ee)
      }
      applyEffectWrapper(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Me, this.engine.stencilState.stencilTest = Pe, this.engine.enableEffect(ee.drawWrapper), this.bindBuffers(ee.effect), ee.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(ee) {
        return void 0 !== ee.renderTarget
      }
      render(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ee.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Pe = null === Me ? null : this._isRenderTargetTexture(Me) ? Me.renderTarget : Me;
        Pe && this.engine.bindFramebuffer(Pe), this.applyEffectWrapper(ee), this.draw(), Pe && this.engine.unBindFramebuffer(Pe), this.restoreStates()
      }
      dispose() {
        const ee = this._vertexBuffers[Be.k.PositionKind];
        ee && (ee.dispose(), delete this._vertexBuffers[Be.k.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.Td.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Ue {
      static RegisterShaderCodeProcessing(ee, Me) {
        Me ? Ue._CustomShaderCodeProcessing[ee ?? ""] = Me : delete Ue._CustomShaderCodeProcessing[ee ?? ""]
      }
      static _GetShaderCodeProcessing(ee) {
        return Ue._CustomShaderCodeProcessing[ee] ?? Ue._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(ee) {
        this.options.name = ee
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
      set effect(ee) {
        this._drawWrapper.effect = ee
      }
      constructor(ee) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new Ee.d(void 0, !0), this.onApplyObservable = new Ee.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...ee,
          name: ee.name || "effectWrapper",
          engine: ee.engine,
          uniforms: ee.uniforms || ee.uniformNames || [],
          uniformNames: void 0,
          samplers: ee.samplers || ee.samplerNames || [],
          samplerNames: void 0,
          attributeNames: ee.attributeNames || ["position"],
          uniformBuffers: ee.uniformBuffers || [],
          defines: ee.defines || "",
          useShaderStore: ee.useShaderStore || !1,
          vertexUrl: ee.vertexUrl || ee.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: ee.fragmentShader || "pass",
          indexParameters: ee.indexParameters,
          blockCompilation: ee.blockCompilation || !1,
          shaderLanguage: ee.shaderLanguage || 0,
          onCompiled: ee.onCompiled || void 0,
          extraInitializations: ee.extraInitializations || void 0,
          extraInitializationsAsync: ee.extraInitializationsAsync || void 0,
          useAsPostProcess: ee.useAsPostProcess ?? !1,
          allowEmptySourceTexture: ee.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), ee.vertexUrl || ee.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.Td.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Qe.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Me = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Me, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Be = arguments.length > 2 ? arguments[2] : void 0,
          fe = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, fe && this._importPromises.push(...fe);
        const Ee = this.options.engine.isWebGPU && !Ue.ForceGLSL;
        this._gatherImports(Ee, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Ee && this._webGPUReady ? Pe.e(697).then((() => Pe(66140))) : Pe.e(687).then((() => Pe(66012)))), void 0 !== Be && Be(Ee, this._importPromises), Ee && this._webGPUReady && (this.options.shaderLanguage = 1), ee || this.updateEffect(Me)
      }
      updateEffect() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Be = arguments.length > 3 ? arguments[3] : void 0,
          fe = arguments.length > 4 ? arguments[4] : void 0,
          Ee = arguments.length > 5 ? arguments[5] : void 0,
          Qe = arguments.length > 6 ? arguments[6] : void 0,
          Fe = arguments.length > 7 ? arguments[7] : void 0;
        const ge = Ue._GetShaderCodeProcessing(this.name);
        if (ge?.defineCustomBindings) {
          const Be = Me?.slice() ?? [];
          Be.push(...this.options.uniforms);
          const fe = Pe?.slice() ?? [];
          fe.push(...this.options.samplers), ee = ge.defineCustomBindings(this.name, ee, Be, fe), Me = Be, Pe = fe
        }
        this.options.defines = ee || "";
        const Ke = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let ke;
        ke = this.options.extraInitializationsAsync ? async () => {
          await (Ke?.()), await this.options.extraInitializationsAsync()
        }: Ke, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Qe ?? this._shaderPath.vertex,
          fragment: Fe ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Me || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Pe || this.options.samplers,
          defines: null !== ee ? ee : "",
          fallbacks: null,
          onCompiled: fe ?? this.options.onCompiled,
          onError: Ee ?? null,
          indexParameters: Be || this.options.indexParameters,
          processCodeAfterIncludes: ge?.processCodeAfterIncludes ? (ee, Me) => ge.processCodeAfterIncludes(this.name, ee, Me) : null,
          processFinalCode: ge?.processFinalCode ? (ee, Me) => ge.processFinalCode(this.name, ee, Me) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: ke
        }, this.options.engine) : this._drawWrapper.effect = new Ne.e(this._shaderPath, this.options.attributeNames, Me || this.options.uniforms, Pe || this.options.samplerNames, this.options.engine, ee, void 0, fe || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, ke), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ee && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Ue._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.xd().Td.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Ue.ForceGLSL = !1, Ue._CustomShaderCodeProcessing = {}
  },
  55493: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      Dispose: () => ue,
      DumpData: () => Re,
      DumpDataAsync: () => Oe,
      DumpFramebuffer: () => me,
      DumpTools: () => Ze,
      EncodeImageAsync: () => de,
      RegisterDumpTools: () => re
    });
    var Be = Pe(43010),
      fe = Pe(55468),
      Ee = Pe(43104),
      Ne = Pe(39582),
      Qe = Pe(39574),
      Fe = Pe(41287),
      ge = Pe(43072),
      Ue = Pe(43017);
    let Ke = null;
    async function ke() {
      return Ke || (Ke = async function() {
        const ee = Qe.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ee instanceof OffscreenCanvas && Fe.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Me
        } = await Promise.resolve().then((() => Pe(42864)));
        if (!Me.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const Be = new Me(ee, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Qe.c.Instances.pop(), Qe.c.OnEnginesDisposedObservable.add((ee => {
          Be && ee !== Be && !Be.mG && 0 === Qe.c.Instances.length && ue()
        })), Be.getCaps().parallelShaderCompile = void 0;
        const Ee = new fe.b(Be),
          {
            passPixelShader: Ne
          } = await Pe.e(705).then((() => Pe(66189))),
          ge = new fe.e({
            engine: Be,
            name: Ne.name,
            fragmentShader: Ne.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ee,
          dumpEngine: {
            engine: Be,
            renderer: Ee,
            wrapper: ge
          }
        }
      }()), await Ke
    }
    let ie = (() => {
      var ee;
      let Me, Pe = [];
      return ee = class {
        static async EncodeImageAsync(ee, Me, Pe, Be, fe, Ne) {
          const Qe = await ke(),
            Fe = Qe.dumpEngine;
          Fe.engine.setSize(Me, Pe, !0);
          const ge = Fe.engine.createRawTexture(ee, Me, Pe, 5, !1, !fe, 1);
          return Fe.renderer.setViewport(), Fe.renderer.applyEffectWrapper(Fe.wrapper), Fe.wrapper.effect._bindTexture("textureSampler", ge), Fe.renderer.draw(), ge.dispose(), await new Promise(((ee, Me) => {
            Ee.f.ToBlob(Qe.canvas, (Pe => {
              Pe ? ee(Pe) : Me(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), Be, Ne)
          }))
        }
      }, (() => {
        const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [Ue.j], (0, Be.j)(ee, null, Me, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ee => "EncodeImageAsync" in ee,
            get: ee => ee.EncodeImageAsync
          },
          metadata: fe
        }, null, Pe), fe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fe
        }), (0, Be.m)(ee, Pe)
      })(), ee
    })();
    const de = ie.EncodeImageAsync;
    async function me(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ee = arguments.length > 5 ? arguments[5] : void 0,
        Ne = arguments.length > 6 ? arguments[6] : void 0;
      const Qe = await Pe.readPixels(0, 0, ee, Me);
      Re(ee, Me, new Uint8Array(Qe.buffer), Be, fe, Ee, !0, void 0, Ne)
    }
    async function Oe(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        fe = arguments.length > 4 ? arguments[4] : void 0,
        Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ue = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ke = arguments.length > 7 ? arguments[7] : void 0;
      if (Pe instanceof Float32Array) {
        const ee = new Uint8Array(Pe.length);
        let Me = Pe.length;
        for (; Me--;) {
          const Be = Pe[Me];
          ee[Me] = Math.round(255 * (0, Ne.Clamp)(Be))
        }
        Pe = ee
      }
      const ke = await ie.EncodeImageAsync(Pe, ee, Me, Be, Qe, Ke);
      void 0 !== fe && Ee.f.DownloadBlob(ke, fe), ke.type !== Be && Fe.d.Warn(`DumpData: The requested mimeType '${Be}' is not supported. The result has mimeType '${ke.type}' instead.`);
      const de = await ke.arrayBuffer();
      return Ue ? de : `data:${Be};base64,${(0,ge.k)(de)}`
    }

    function Re(ee, Me, Pe, Be) {
      let fe = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== fe || Be || (fe = ""), Oe(ee, Me, Pe, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", fe, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ee => {
        Be && Be(ee)
      }))
    }

    function ue() {
      Ke && (Ke?.then((ee => {
        ee.canvas instanceof HTMLCanvasElement && ee.canvas.remove(), ee.dumpEngine && (ee.dumpEngine.engine.dispose(), ee.dumpEngine.renderer.dispose(), ee.dumpEngine.wrapper.dispose())
      })), Ke = null)
    }
    const Ze = {
      DumpData: Re,
      DumpDataAsync: Oe,
      DumpFramebuffer: me,
      Dispose: ue
    };
    let Se = !1;

    function re() {
      if (Se) return;
      Se = !0;
      Ee.f.DumpData = Re, Ee.f.DumpDataAsync = Oe, Ee.f.DumpFramebuffer = me
    }
  },
  55475: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ie,
      f: () => de,
      h: () => me
    });
    var Be = Pe(43489),
      fe = Pe(55482),
      Ee = Pe(43010),
      Ne = Pe(55465),
      Qe = Pe(43032),
      Fe = Pe(55490),
      ge = Pe(43017);
    class Ue extends Ne.e {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(ee, Me) {
        let Pe = arguments.length > 4 ? arguments[4] : void 0;
        const Be = {
          size: "number" === typeof Me ? Me : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: Pe,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...Me
        };
        super(ee, Fe.f.FragmentUrl, {
          effectWrapper: "number" !== typeof Me && Me.effectWrapper ? void 0 : new Fe.f(ee, Pe, Be),
          ...Be
        })
      }
      static _Parse(ee, Me, Pe, Be) {
        return Qe.e.Parse((() => new Ue(ee.name, ee.options, Me, ee.renderTargetSamplingMode, ee._engine, ee.reusable)), ee, Pe, Be)
      }
    }(() => {
      var ee;
      let Me, Pe = Ne.e,
        Be = [];
      ee = class extends Pe {
        get face() {
          return this._effectWrapper.face
        }
        set face(ee) {
          this._effectWrapper.face = ee
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ee, Me) {
          let Pe = arguments.length > 4 ? arguments[4] : void 0;
          const fe = {
            size: "number" === typeof Me ? Me : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Pe,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Me
          };
          super(ee, Fe.f.FragmentUrl, {
            effectWrapper: "number" !== typeof Me && Me.effectWrapper ? void 0 : new Fe.e(ee, Pe, fe),
            ...fe
          }), (0, Ee.m)(this, Be)
        }
        static _Parse(Me, Pe, Be, fe) {
          return Qe.e.Parse((() => new ee(Me.name, Me.options, Pe, Me.renderTargetSamplingMode, Me._engine, Me.reusable)), Me, Be, fe)
        }
      }, (() => {
        const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(Pe[Symbol.metadata] ?? null) : void 0;
        Me = [(0, ge.L)()], (0, Ee.j)(ee, null, Me, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ee => "face" in ee,
            get: ee => ee.face
          },
          metadata: fe
        }, null, Be), fe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fe
        })
      })()
    })();
    var Ke = Pe(39582),
      ke = Pe(43083);

    function ie(ee, Me, Pe, Be, fe, Ee, Qe, Fe) {
      const ge = Me.xd();
      return Me.isReady = !1, fe = fe ?? Me.samplingMode, Be = Be ?? Me.type, Ee = Ee ?? Me.format, Qe = Qe ?? Me.width, Fe = Fe ?? Me.height, -1 === Be && (Be = 0), new Promise((Ue => {
        const Ke = new Ne.e("postprocess", ee, null, null, 1, null, fe, ge, !1, void 0, Be, void 0, null, !1, Ee);
        Ke.externalTextureSamplerBinding = !0;
        const ke = ge.createRenderTargetTexture({
          width: Qe,
          height: Fe
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: fe,
          type: Be,
          format: Ee
        });
        Ke.onEffectCreatedObservable.addOnce((ee => {
          ee.executeWhenCompiled((() => {
            Ke.onApply = ee => {
              ee._bindTexture("textureSampler", Me), ee.setFloat2("scale", 1, 1)
            }, Pe.postProcessManager.directRender([Ke], ke, !0), ge.restoreDefaultFramebuffer(), ge._releaseTexture(Me), Ke && Ke.dispose(), ke._swapAndDie(Me), Me.type = Be, Me.format = 5, Me.isReady = !0, Ue(Me)
          }))
        }))
      }))
    }
    async function de(ee, Me, Ee) {
      let Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        ge = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ue = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(ee) {
        if (ee.isReady()) return;
        if (ee.loadingError) throw new Error(ee.errorObject?.message || `Texture ${ee.name} errored while loading.`);
        const Me = ee.onLoadObservable;
        if (Me) return await new Promise((ee => Me.addOnce((() => ee()))));
        const Pe = ee._texture?.onLoadedObservable;
        if (Pe) return await new Promise((ee => Pe.addOnce((() => ee()))));
        throw new Error(`Cannot determine readiness of texture ${ee.name}.`)
      }(ee);
      const ke = ee.getInternalTexture(),
        ie = ee.is3D || !!ke?.is3D,
        {
          width: de,
          height: me
        } = ee.getSize(),
        Oe = Me ?? de,
        Re = Ee ?? me;
      if (ge || ie || function(ee) {
          switch (ee) {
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
        }(ee.textureFormat) || Oe !== de || Re !== me) {
        if (ee.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${ge?"RTT":"compression"} is not supported.`);
        return await async function(ee, Me, Ee, Qe, Fe) {
          let ge = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Ue = ee.oW(),
            Ke = Ue.xd(),
            ke = ee.getInternalTexture(),
            ie = ee.is3D || !!ke?.is3D;
          let de;
          if (Ke.isWebGPU ? ie ? await Pe.e(701).then((() => Pe(66178))) : ee.isCube ? await Pe.e(702).then((() => Pe(66182))) : await Pe.e(703).then((() => Pe(66184))) : ie ? await Pe.e(698).then((() => Pe(66156))) : ee.isCube ? await Pe.e(699).then((() => Pe(66163))) : await Pe.e(700).then((() => Pe(66170))), ie) de = new Ne.e("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: Be.d.NEAREST_NEAREST_MIPNEAREST,
            engine: Ke,
            shaderLanguage: Ke.isWebGPU ? 1 : 0
          });
          else if (ee.isCube) {
            const ee = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            de = new Ne.e("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: Be.d.NEAREST_NEAREST_MIPNEAREST,
              engine: Ke,
              defines: ee[Qe],
              shaderLanguage: Ke.isWebGPU ? 1 : 0
            })
          } else de = new Ne.e("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: Be.d.NEAREST_NEAREST_MIPNEAREST,
            engine: Ke,
            shaderLanguage: Ke.isWebGPU ? 1 : 0
          });
          await new Promise((ee => {
            de.onEffectCreatedObservable.addOnce((Me => {
              Me.executeWhenCompiled((() => {
                ee(0)
              }))
            }))
          }));
          const me = new fe.e("temp", {
            width: Me,
            height: Ee
          }, Ue, !1);
          de.onApply = function(Me) {
            Me.setTexture("textureSampler", ee), Me.setFloat("lod", Fe), Me.setInt("gamma", ee.gammaSpace ? 1 : 0), ie && Me.setFloat("slice", ge)
          };
          try {
            if (me.renderTarget && ke) {
              const Pe = ke.samplingMode;
              0 !== Fe ? ee.updateSamplingMode(Be.d.NEAREST_NEAREST_MIPNEAREST) : ee.updateSamplingMode(Be.d.NEAREST_NEAREST), Ue.postProcessManager.directRender([de], me.renderTarget, !0), ee.updateSamplingMode(Pe);
              const fe = await Ke.readPixels(0, 0, Me, Ee),
                Ne = new Uint8Array(fe.buffer, fe.byteOffset, fe.byteLength);
              return Ke.unBindFramebuffer(me.renderTarget), Ne
            }
            throw Error("Render to texture failed.")
          } finally {
            me.dispose(), de.dispose()
          }
        }(ee, Oe, Re, Qe, Fe, Ue)
      }
      let ue = await ee.readPixels(Qe, Fe);
      if (!ue) throw new Error(`Failed to read pixels from texture ${ee.name}.`);
      if (ue instanceof Float32Array) {
        const ee = new Uint8Array(ue.length);
        let Me = ue.length;
        for (; Me--;) {
          const Pe = ue[Me];
          ee[Me] = Math.round(255 * (0, Ke.Clamp)(Pe))
        }
        ue = ee
      }
      const Ze = Oe * Re,
        Se = 4 * Ze;
      if (ue.length !== Se) {
        const ee = 0 === Ze ? 0 : ue.length / Ze;
        if (1 === ee || 2 === ee || 3 === ee) {
          const Me = new Uint8Array(Se);
          for (let Pe = 0, Be = 0, fe = 0; Pe < Ze; Pe++, fe += 4) {
            const Pe = ue[Be++];
            if (1 === ee) {
              Me[fe] = Pe, Me[fe + 1] = Pe, Me[fe + 2] = Pe, Me[fe + 3] = 255;
              continue
            }
            const Ee = ue[Be++];
            2 !== ee ? (Me[fe] = Pe, Me[fe + 1] = Ee, Me[fe + 2] = ue[Be++], Me[fe + 3] = 255) : (Me[fe] = Pe, Me[fe + 1] = Ee, Me[fe + 2] = 0, Me[fe + 3] = 255)
          }
          return Me
        }
      }
      return ue
    }
    const me = {
      CreateResizedCopy: function(ee, Me, Pe) {
        let Ee = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Ne = ee.oW(),
          Qe = Ne.xd(),
          Fe = new fe.e("resized" + ee.name, {
            width: Me,
            height: Pe
          }, Ne, !ee.noMipmap, !0, ee._texture.type, !1, ee.samplingMode, !1);
        Fe.wrapU = ee.wrapU, Fe.wrapV = ee.wrapV, Fe.uOffset = ee.uOffset, Fe.vOffset = ee.vOffset, Fe.uScale = ee.uScale, Fe.vScale = ee.vScale, Fe.uAng = ee.uAng, Fe.vAng = ee.vAng, Fe.wAng = ee.wAng, Fe.coordinatesIndex = ee.coordinatesIndex, Fe.level = ee.level, Fe.anisotropicFilteringLevel = ee.anisotropicFilteringLevel, Fe._texture.isReady = !1, ee.wrapU = Be.d.CLAMP_ADDRESSMODE, ee.wrapV = Be.d.CLAMP_ADDRESSMODE;
        const ge = new Ue("pass", 1, null, Ee ? Be.d.BILINEAR_SAMPLINGMODE : Be.d.NEAREST_SAMPLINGMODE, Qe, !1, 0);
        return ge.externalTextureSamplerBinding = !0, ge.onEffectCreatedObservable.addOnce((Me => {
          Me.executeWhenCompiled((() => {
            ge.onApply = function(Me) {
              Me.setTexture("textureSampler", ee)
            };
            const Me = Fe.renderTarget;
            Me && (Ne.postProcessManager.directRender([ge], Me), Qe.unBindFramebuffer(Me), Fe.disposeFramebufferObjects(), ge.dispose(), Fe.getInternalTexture().isReady = !0)
          }))
        })), Fe
      },
      ApplyPostProcess: ie,
      ToHalfFloat: ke.h,
      FromHalfFloat: ke.c,
      GetTextureDataAsync: de
    }
  },
  55465: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => de
    });
    var Be = Pe(43010),
      fe = Pe(43112),
      Ee = Pe(39579),
      Ne = Pe(39549),
      Qe = Pe(42867),
      Fe = Pe(43017),
      ge = Pe(43032),
      Ue = Pe(39593),
      Ke = Pe(42912),
      ke = Pe(42944),
      ie = Pe(55468);
    let de = (() => {
        var ee;
        let Me, Qe, Ke, de, me, Re, ue, Ze, Se, re, Ie, De, be, ve, ne, Ae, ae = [],
          oe = [],
          we = [],
          Je = [],
          Xe = [],
          le = [],
          Ge = [],
          Ve = [],
          ye = [],
          Le = [],
          Ce = [],
          We = [],
          Ye = [],
          Te = [],
          xe = [],
          He = [],
          qe = [],
          ze = [],
          pe = [],
          ce = [],
          je = [],
          se = [],
          he = [],
          te = [],
          eM = [],
          MM = [],
          PM = [],
          BM = [],
          fM = [];
        return ee = class {
          static get ForceGLSL() {
            return ie.e.ForceGLSL
          }
          static set ForceGLSL(ee) {
            ie.e.ForceGLSL = ee
          }
          static RegisterShaderCodeProcessing(ee, Me) {
            ie.e.RegisterShaderCodeProcessing(ee, Me)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(ee) {
            this._effectWrapper.name = ee
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(ee) {
            this._effectWrapper.alphaMode = ee
          }
          get samples() {
            return this._samples
          }
          set samples(ee) {
            this._samples = Math.min(ee, this._engine.getCaps().maxMSAASamples), this._textures.forEach((ee => {
              ee.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(ee) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), ee && (this._onActivateObserver = this.onActivateObservable.add(ee))
          }
          set onSizeChanged(ee) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(ee)
          }
          set onApply(ee) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(ee)
          }
          set onBeforeRender(ee) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ee)
          }
          set onAfterRender(ee) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ee)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(ee) {
            this._forcedOutputTexture = ee
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.Ree
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.FPe(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Me, Pe, Qe, Fe, ge, Ue) {
            let Ke = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              ke = arguments.length > 7 ? arguments[7] : void 0,
              de = arguments.length > 8 ? arguments[8] : void 0,
              me = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Re = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              ue = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Ze = arguments.length > 12 ? arguments[12] : void 0,
              Se = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              re = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Ie = arguments.length > 15 ? arguments[15] : void 0,
              De = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Be.m)(this, ae), null), this.uniqueId = (0, Be.m)(this, oe, void 0), this.width = ((0, Be.m)(this, we), (0, Be.m)(this, Je, -1)), this.height = ((0, Be.m)(this, Xe), (0, Be.m)(this, le, -1)), this.nodeMaterialSource = ((0, Be.m)(this, Ge), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Be.m)(this, Ve, void 0), this.clearColor = ((0, Be.m)(this, ye), (0, Be.m)(this, Le, void 0)), this.autoClear = ((0, Be.m)(this, Ce), (0, Be.m)(this, We, !0)), this.forceAutoClearInAlphaMode = ((0, Be.m)(this, Ye), (0, Be.m)(this, Te, !1)), this.alphaConstants = ((0, Be.m)(this, xe), (0, Be.m)(this, He, void 0)), this.animations = ((0, Be.m)(this, qe), []), this.enablePixelPerfectMode = (0, Be.m)(this, ze, !1), this.forceFullscreenViewport = ((0, Be.m)(this, pe), (0, Be.m)(this, ce, !0)), this.inspectableCustomProperties = (0, Be.m)(this, je), this.scaleMode = (0, Be.m)(this, se, 1), this.alwaysForcePOT = ((0, Be.m)(this, he), (0, Be.m)(this, te, !1)), this._samples = ((0, Be.m)(this, eM), (0, Be.m)(this, MM, 1)), this.adaptScaleToCurrentViewport = ((0, Be.m)(this, PM), (0, Be.m)(this, BM, !1)), this.doNotSerialize = ((0, Be.m)(this, fM), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new fe.g(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Ne.s(1, 1), this._texelSize = Ne.s.Zero(), this.onActivateObservable = new Ee.d, this.onSizeChangedObservable = new Ee.d, this.onApplyObservable = new Ee.d, this.onBeforeRenderObservable = new Ee.d, this.onAfterRenderObservable = new Ee.d, this.zW = new Ee.d, Oe();
            let be, ve = 1,
              ne = null;
            if (Qe && !Array.isArray(Qe)) {
              const ee = Qe;
              Qe = ee.uniforms ?? null, Fe = ee.samplers ?? null, ve = ee.size ?? 1, Ue = ee.camera ?? null, Ke = ee.samplingMode ?? 1, ke = ee.engine, de = ee.reusable, me = Array.isArray(ee.defines) ? ee.defines.join("\n") : ee.defines ?? null, Re = ee.textureType ?? 0, ue = ee.vertexUrl ?? "postprocess", Ze = ee.indexParameters, Se = ee.blockCompilation ?? !1, re = ee.textureFormat ?? 5, Ie = ee.shaderLanguage ?? 0, ne = ee.uniformBuffers ?? null, De = ee.extraInitializations, be = ee.effectWrapper
            } else ge && (ve = "number" === typeof ge ? ge : {
              width: ge.width,
              height: ge.height
            });
            if (this._useExistingThinPostProcess = !!be, this._effectWrapper = be ?? new ie.e({
                name: Me,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Pe,
                engine: ke || Ue?.oW().xd(),
                uniforms: Qe,
                samplers: Fe,
                uniformBuffers: ne,
                defines: me,
                vertexUrl: ue,
                indexParameters: Ze,
                blockCompilation: !0,
                shaderLanguage: Ie,
                extraInitializations: void 0
              }), this.name = Me, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Ue ? (this.Ree = Ue, this._scene = Ue.oW(), Ue.attachPostProcess(this), this._engine = this._scene.xd(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : ke && (this._engine = ke, this._engine.postProcesses.push(this)), this._options = ve, this.renderTargetSamplingMode = Ke || 1, this._reusable = de || !1, this._textureType = Re, this._textureFormat = re, this._shaderLanguage = Ie || 0, this._samplers = Fe || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Pe, this._vertexUrl = ue, this._parameters = Qe || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = ne || [], this._indexParameters = Ze, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Me = [];
              this._gatherImports(this._engine.isWebGPU && !ee.ForceGLSL, Me), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(Se, me, De, Me)
            }
          }
          _gatherImports() {
            let ee = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ee.push(Promise.all([Pe.e(697).then((() => Pe(66140)))])) : ee.push(Promise.all([Pe.e(687).then((() => Pe(66012)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          xd() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(ee) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ee, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new fe.g(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Be = arguments.length > 3 ? arguments[3] : void 0,
              fe = arguments.length > 4 ? arguments[4] : void 0,
              Ee = arguments.length > 5 ? arguments[5] : void 0,
              Ne = arguments.length > 6 ? arguments[6] : void 0,
              Qe = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ee, Me, Pe, Be, fe, Ee, Ne, Qe), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ee, Me) {
            let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let fe = 0; fe < this._textureCache.length; fe++)
              if (this._textureCache[fe].texture.width === ee.width && this._textureCache[fe].texture.height === ee.height && this._textureCache[fe].postProcessChannel === Pe && this._textureCache[fe].texture._generateDepthBuffer === Me.generateDepthBuffer && this._textureCache[fe].texture.samples === Me.samples) return this._textureCache[fe].texture;
            const Be = this._engine.createRenderTargetTexture(ee, Me);
            return this._textureCache.push({
              texture: Be,
              postProcessChannel: Pe,
              lastUsedRenderId: -1
            }), Be
          }
          _flushTextureCache() {
            const ee = this._renderId;
            for (let Me = this._textureCache.length - 1; Me >= 0; Me--)
              if (ee - this._textureCache[Me].lastUsedRenderId > 100) {
                let ee = !1;
                for (let Pe = 0; Pe < this._textures.length; Pe++)
                  if (this._textures.data[Pe] === this._textureCache[Me].texture) {
                    ee = !0;
                    break
                  } ee || (this._textureCache[Me].texture.dispose(), this._textureCache.splice(Me, 1))
              }
          }
          resize(ee, Me) {
            let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ee, this.height = Me;
            let Ee = null;
            if (Pe)
              for (let Fe = 0; Fe < Pe._postProcesses.length; Fe++)
                if (null !== Pe._postProcesses[Fe]) {
                  Ee = Pe._postProcesses[Fe];
                  break
                } const Ne = {
                width: this.width,
                height: this.height
              },
              Qe = {
                generateMipMaps: Be,
                generateDepthBuffer: fe || Ee === this,
                generateStencilBuffer: (fe || Ee === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Ne, Qe, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Ne, Qe, 1)), this._texelSize.FPe(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ee;
            if (this._shareOutputWithPostProcess) ee = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ee = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Me;
              ee = this.inputTexture;
              for (let Pe = 0; Pe < this._textureCache.length; Pe++)
                if (this._textureCache[Pe].texture === ee) {
                  Me = this._textureCache[Pe];
                  break
                } Me && (Me.lastUsedRenderId = this._renderId)
            }
            return ee
          }
          activate(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Pe = arguments.length > 2 ? arguments[2] : void 0;
            const Be = null === ee || void 0 !== ee.cameraRigMode ? ee || this.Ree : null,
              fe = Be?.oW() ?? ee,
              Ee = fe.xd(),
              Ne = Ee.getCaps().maxTextureSize,
              Qe = (Me ? Me.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Fe = (Me ? Me.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let ge = this._options.width || Qe,
              Ue = this._options.height || Fe;
            const Ke = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let ie = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ee = Ee.currentViewport;
                ee && (ge *= ee.width, Ue *= ee.height)
              }(Ke || this.alwaysForcePOT) && (this._options.width || (ge = Ee.needPOTTextures ? (0, ke.f)(ge, Ne, this.scaleMode) : ge), this._options.height || (Ue = Ee.needPOTTextures ? (0, ke.f)(Ue, Ne, this.scaleMode) : Ue)), this.width === ge && this.height === Ue && (ie = this._getTarget()) || this.resize(ge, Ue, Be, Ke, Pe), this._textures.forEach((ee => {
                ee.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ee, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return ie || (ie = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.FPe(Qe / ge, Fe / Ue), this._engine.bindFramebuffer(ie, 0, Qe, Fe, this.forceFullscreenViewport)) : (this._scaleRatio.FPe(1, 1), this._engine.bindFramebuffer(ie, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Be), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : fe.clearColor, fe._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), ie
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
            let ee;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.xd().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ee = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ee?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let ee = this._textureCache.length - 1; ee >= 0; ee--) this._textureCache[ee].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(ee) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = ee.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(ee) {
            let Me;
            if (ee = ee || this.Ree, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Me = this._parentContainer.postProcesses.indexOf(this), Me > -1 && this._parentContainer.postProcesses.splice(Me, 1), this._parentContainer = null), Me = this._engine.postProcesses.indexOf(this), -1 !== Me && this._engine.postProcesses.splice(Me, 1), this.zW.notifyObservers(), ee) {
              if (ee.detachPostProcess(this), Me = ee._postProcesses.indexOf(this), 0 === Me && ee._postProcesses.length > 0) {
                const ee = this.Ree._getFirstPostProcess();
                ee && ee.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ee = ge.e.Serialize(this),
              Me = this.getCamera() || this._scene && this._scene.activeCamera;
            return ee.customType = "BABYLON." + this.getClassName(), ee.cameraId = Me ? Me.id : null, ee.reusable = this._reusable, ee.textureType = this._textureType, ee.fragmentUrl = this._fragmentUrl, ee.parameters = this._parameters, ee.samplers = this._samplers, ee.uniformBuffers = this._uniformBuffers, ee.options = this._options, ee.defines = this._postProcessDefines, ee.textureFormat = this._textureFormat, ee.vertexUrl = this._vertexUrl, ee.indexParameters = this._indexParameters, ee
          }
          clone() {
            const Me = this.serialize();
            Me._engine = this._engine, Me.cameraId = null;
            const Pe = ee.Parse(Me, this._scene, "");
            return Pe ? (Pe.onActivateObservable = this.onActivateObservable.clone(), Pe.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Pe.onApplyObservable = this.onApplyObservable.clone(), Pe.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Pe.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Pe._prePassEffectConfiguration = this._prePassEffectConfiguration, Pe) : null
          }
          static Parse(ee, Me, Pe) {
            const Be = (0, Ue.e)(ee.customType);
            if (!Be || !Be._Parse) return null;
            const fe = Me ? Me.getCameraById(ee.cameraId) : null;
            return Be._Parse(ee, fe, Me, Pe)
          }
          static _Parse(Me, Pe, Be, fe) {
            return ge.e.Parse((() => new ee(Me.name, Me.fragmentUrl, Me.parameters, Me.samplers, Me.options, Pe, Me.renderTargetSamplingMode, Me._engine, Me.reusable, Me.defines, Me.textureType, Me.vertexUrl, Me.indexParameters, !1, Me.textureFormat)), Me, Be, fe)
          }
        }, (() => {
          const Pe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Me = [(0, Fe.L)()], Qe = [(0, Fe.L)()], Ke = [(0, Fe.L)()], de = [(0, Fe.L)()], me = [(0, Fe.L)()], Re = [(0, Fe.m)()], ue = [(0, Fe.L)()], Ze = [(0, Fe.L)()], Se = [(0, Fe.L)()], re = [(0, Fe.L)()], Ie = [(0, Fe.L)()], De = [(0, Fe.L)()], be = [(0, Fe.L)()], ve = [(0, Fe.L)()], ne = [(0, Fe.L)("samples")], Ae = [(0, Fe.L)()], (0, Be.j)(ee, null, Qe, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ee => "name" in ee,
              get: ee => ee.name
            },
            metadata: Pe
          }, null, ae), (0, Be.j)(ee, null, Se, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "alphaMode" in ee,
              get: ee => ee.alphaMode
            },
            metadata: Pe
          }, null, ae), (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ee => "uniqueId" in ee,
              get: ee => ee.uniqueId,
              set: (ee, Me) => {
                ee.uniqueId = Me
              }
            },
            metadata: Pe
          }, oe, we), (0, Be.j)(null, null, Ke, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ee => "width" in ee,
              get: ee => ee.width,
              set: (ee, Me) => {
                ee.width = Me
              }
            },
            metadata: Pe
          }, Je, Xe), (0, Be.j)(null, null, de, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ee => "height" in ee,
              get: ee => ee.height,
              set: (ee, Me) => {
                ee.height = Me
              }
            },
            metadata: Pe
          }, le, Ge), (0, Be.j)(null, null, me, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "renderTargetSamplingMode" in ee,
              get: ee => ee.renderTargetSamplingMode,
              set: (ee, Me) => {
                ee.renderTargetSamplingMode = Me
              }
            },
            metadata: Pe
          }, Ve, ye), (0, Be.j)(null, null, Re, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "clearColor" in ee,
              get: ee => ee.clearColor,
              set: (ee, Me) => {
                ee.clearColor = Me
              }
            },
            metadata: Pe
          }, Le, Ce), (0, Be.j)(null, null, ue, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ee => "autoClear" in ee,
              get: ee => ee.autoClear,
              set: (ee, Me) => {
                ee.autoClear = Me
              }
            },
            metadata: Pe
          }, We, Ye), (0, Be.j)(null, null, Ze, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "forceAutoClearInAlphaMode" in ee,
              get: ee => ee.forceAutoClearInAlphaMode,
              set: (ee, Me) => {
                ee.forceAutoClearInAlphaMode = Me
              }
            },
            metadata: Pe
          }, Te, xe), (0, Be.j)(null, null, re, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ee => "alphaConstants" in ee,
              get: ee => ee.alphaConstants,
              set: (ee, Me) => {
                ee.alphaConstants = Me
              }
            },
            metadata: Pe
          }, He, qe), (0, Be.j)(null, null, Ie, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "enablePixelPerfectMode" in ee,
              get: ee => ee.enablePixelPerfectMode,
              set: (ee, Me) => {
                ee.enablePixelPerfectMode = Me
              }
            },
            metadata: Pe
          }, ze, pe), (0, Be.j)(null, null, De, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ee => "forceFullscreenViewport" in ee,
              get: ee => ee.forceFullscreenViewport,
              set: (ee, Me) => {
                ee.forceFullscreenViewport = Me
              }
            },
            metadata: Pe
          }, ce, je), (0, Be.j)(null, null, be, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "scaleMode" in ee,
              get: ee => ee.scaleMode,
              set: (ee, Me) => {
                ee.scaleMode = Me
              }
            },
            metadata: Pe
          }, se, he), (0, Be.j)(null, null, ve, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ee => "alwaysForcePOT" in ee,
              get: ee => ee.alwaysForcePOT,
              set: (ee, Me) => {
                ee.alwaysForcePOT = Me
              }
            },
            metadata: Pe
          }, te, eM), (0, Be.j)(null, null, ne, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ee => "_samples" in ee,
              get: ee => ee._samples,
              set: (ee, Me) => {
                ee._samples = Me
              }
            },
            metadata: Pe
          }, MM, PM), (0, Be.j)(null, null, Ae, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ee => "adaptScaleToCurrentViewport" in ee,
              get: ee => ee.adaptScaleToCurrentViewport,
              set: (ee, Me) => {
                ee.adaptScaleToCurrentViewport = Me
              }
            },
            metadata: Pe
          }, BM, fM), Pe && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Pe
          })
        })(), ee
      })(),
      me = !1;

    function Oe() {
      me || (me = !0, Ke.b.prototype.setTextureFromPostProcess = function(ee, Me, Pe) {
        let Be = null;
        Me && (Me._forcedOutputTexture ? Be = Me._forcedOutputTexture : Me._textures.data[Me._currentRenderTextureInd] && (Be = Me._textures.data[Me._currentRenderTextureInd])), this._bindTexture(ee, Be?.texture ?? null, Pe)
      }, Ke.b.prototype.setTextureFromPostProcessOutput = function(ee, Me, Pe) {
        this._bindTexture(ee, Me?._outputTexture?.texture ?? null, Pe)
      }, Qe.e.prototype.setTextureFromPostProcess = function(ee, Me) {
        this._engine.setTextureFromPostProcess(this._samplers[ee], Me, ee)
      }, Qe.e.prototype.setTextureFromPostProcessOutput = function(ee, Me) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ee], Me, ee)
      }, (0, Ue.h)("BABYLON.PostProcess", de))
    }
  },
  55490: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      f: () => Ee
    });
    var Be = Pe(55468),
      fe = Pe(39574);
    class Ee extends Be.e {
      _gatherImports(ee, Me) {
        ee ? (this._webGPUReady = !0, Me.push(Promise.all([Pe.e(704).then((() => Pe(66186)))]))) : Me.push(Promise.all([Pe.e(705).then((() => Pe(66189)))])), super._gatherImports(ee, Me)
      }
      constructor(ee) {
        let Me = arguments.length > 2 ? arguments[2] : void 0;
        const Pe = {
          name: ee,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || fe.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Ee.FragmentUrl,
          ...Me
        };
        Pe.engine || (Pe.engine = fe.c.LastCreatedEngine), super(Pe)
      }
    }
    Ee.FragmentUrl = "pass";
    class Ne extends Be.e {
      _gatherImports(ee, Me) {
        ee ? (this._webGPUReady = !0, Me.push(Promise.all([Pe.e(706).then((() => Pe(66198)))]))) : Me.push(Promise.all([Pe.e(707).then((() => Pe(66204)))])), super._gatherImports(ee, Me)
      }
      constructor(ee) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ee,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || fe.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Ne.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(ee) {
        if (!(ee < 0 || ee > 5)) switch (this._face = ee, this._face) {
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
    Ne.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);