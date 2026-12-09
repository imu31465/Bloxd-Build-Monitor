export const id = 673;
export const ids = [673];
export const modules = {
  57627: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Pe
    });
    var le = je(40942),
      Me = je(40916),
      ae = je(44912),
      Re = je(44564),
      ne = je(44362),
      Ye = je(42668),
      re = je(44550),
      oe = je(44575),
      Ke = je(40924),
      ie = je(44319),
      Ae = je(44532),
      we = je(44623);
    class fe {
      get renderList() {
        return this._renderList
      }
      set renderList(ee) {
        this._renderList !== ee && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ee && (this._unObserveRenderList = (0, Ke.g)(ee, this._renderListHasChanged)), this._renderList = ee)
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
              const Qe = this._renderPassIds[ee];
              this._engine._renderPassNames[Qe] = `${this._name}#${ee}`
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
      setMaterialForRendering(ee, Qe) {
        let je;
        je = Array.isArray(ee) ? ee : [ee];
        for (let le = 0; le < je.length; ++le)
          for (let ee = 0; ee < this.options.numPasses; ++ee) {
            let Me = je[le];
            je[le].OE && (Me = je[le].Foe), Me.setMaterialForRenderPass(this._renderPassIds[ee], void 0 !== Qe ? Array.isArray(Qe) ? Qe[ee] : Qe : void 0)
          }
      }
      _freezeActiveMeshes(ee) {
        this._freezeActiveMeshesCancel = (0, ie.h)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ee)
            for (let ee = 0; ee < this._activeMeshes.length; ee++) this._activeMeshes.data[ee]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ee, Qe) => {
          this._freezeActiveMeshesCancel = null, Qe ? (Ye.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ee && Ye.d.Error(ee)) : (Ye.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ee && (Ye.d.Error(ee), ee.stack && Ye.d.Error(ee.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ee = 0; ee < this._activeMeshes.length; ee++) this._activeMeshes.data[ee]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ee, Qe, je) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ee, Qe) => {
          const je = this._renderList ? this._renderList.length : 0;
          if (0 === Qe && je > 0 || 0 === je)
            for (const le of this._scene.meshes) le._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new le.e, this.onAfterRenderObservable = new le.e, this.onBeforeRenderingManagerRenderObservable = new le.e, this.onAfterRenderingManagerRenderObservable = new le.e, this.onInitRenderingObservable = new le.e, this.onFinishRenderingObservable = new le.e, this.onFastPathRenderObservable = new le.e, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Ae.i(256), this._activeBoundingBoxes = new Ae.i(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ee, this._scene = Qe, this._engine = this._scene.Dw(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...je
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new oe.b(Qe), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ee of this._scene.lights) ee.getTypeID() === we.b.LIGHTTYPEID_CLUSTERED_CONTAINER && ee.isSupported && ee._updateBatches(this.activeCamera).render()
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
      _createSceneUBO(ee, Qe) {
        const je = this._scene.Dw(),
          le = new re.b(je, void 0, Qe, ee, void 0, !1);
        return le.addUniform("viewProjection", 16), Qe && le.addUniform("viewProjectionR", 16), le.addUniform("view", 16), le.addUniform("projection", 16), le.addUniform("vEyePosition", 4), le.addUniform("inverseProjection", 16), le
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ee = this._engine._currentRenderTarget,
          Qe = !(!ee || !ee.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ee = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ee} for ${this.name}`, Qe)), this._sceneUBOIsMultiview.push(Qe)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Qe && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Qe), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Qe);
        const je = this._sceneUBOs[this._currentSceneUBOIndex++];
        return je.unbindEffect(), je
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
      isReadyForRendering(ee, Qe) {
        this.prepareRenderList(), this.initRender(ee, Qe);
        const je = this._checkReadiness();
        return this.finishRender(), je
      }
      prepareRenderList() {
        const ee = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Qe = 0; Qe < this._waitingRenderList.length; Qe++) {
              const je = this._waitingRenderList[Qe],
                le = ee.getMeshById(je);
              le && this.renderList.push(le)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ee = this._scene.meshes;
          for (let Qe = 0; Qe < ee.length; Qe++) {
            const je = ee[Qe];
            this.renderListPredicate(je) && this.renderList.push(je)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ee, Qe) {
        const je = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), je && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(je.getViewMatrix(), je.getProjectionMatrix(!0)), this._scene._activeCamera = je, this._engine.setViewport(je.rigParent ? je.rigParent.viewport : je.viewport, ee, Qe)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ee = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ee.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ee._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ee.activeCamera && ee.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ee.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ee], this.onBeforeRenderObservable.notifyObservers(ee);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ee);
        else {
          const Qe = this._prepareRenderingManager(ee),
            je = this._scene.getOutlineRenderer?.(),
            le = je?.enabled;
          je && (je.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ee), this._renderingManager.render(this.customRenderFunction, Qe, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ee), je && (je.enabled = le)
        }
        Qe || this.onAfterRenderObservable.notifyObservers(ee), this._engine.currentRenderPassId = je
      }
      _checkReadiness() {
        const ee = this._scene,
          Qe = this._engine.currentRenderPassId;
        let je = !0;
        ee.getViewMatrix() || ee.updateTransformMatrix();
        const le = this.options.numPasses;
        for (let Me = 0; Me < le && je; Me++) {
          const Qe = this.renderList ? this.renderList : ee.frameGraph ? ee.meshes : ee.getActiveMeshes().data,
            ae = this.renderList || ee.frameGraph ? Qe.length : ee.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Me], this.onBeforeRenderObservable.notifyObservers(Me);
          let Re = null,
            ne = ae;
          this.getCustomRenderList && (Re = this.getCustomRenderList(Me, Qe, ae), Re && (ne = Re.length)), Re || (Re = Qe), this.options.doNotChangeAspectRatio || ee.updateTransformMatrix(!0);
          for (let ee = 0; ee < ne && je; ++ee) {
            const Qe = Re[ee];
            if (!Qe.isEnabled() || Qe.isBlocked || !Qe.isVisible || !Qe.fT) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Qe, this.refreshRate, !0)) {
                je = !1;
                continue
              }
            } else if (!Qe.isReady(!0)) {
              je = !1;
              continue
            }
            let le = Qe._edgesRenderer,
              Me = Qe.hasThinInstances;
            if (Qe.OE) {
              const ee = Qe.Foe;
              ee.edgesShareWithInstances && ee._edgesRenderer?.isEnabled && (le = ee._edgesRenderer, Me = !0)
            } else Qe.Goe && Qe.edgesShareWithInstances && (Me = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && le?.isEnabled && (le.isReady(Me) || (je = !1))
          }
          if (this.renderParticles && ee.particlesEnabled) {
            const Qe = this.particleSystemList || ee.pT;
            for (const ee of Qe) ee.isReady() || (je = !1)
          }
          if (this.renderSprites && ee.spritesEnabled) {
            const Qe = this.spriteManagerList || ee.spriteManagers;
            if (Qe)
              for (const le of Qe) ee.activeCamera && 0 === (le.layerMask & ee.activeCamera.layerMask) || le.isReady && !le.isReady() && (je = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Me), le > 1 && (ee.incrementRenderId(), ee.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Qe, je
      }
      _prepareRenderingManager() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = this._scene;
        let le, Me, ae = null;
        const Re = this.renderList ? this.renderList : je.frameGraph ? je.meshes : je.getActiveMeshes().data,
          ne = this.renderList || je.frameGraph ? Re.length : je.getActiveMeshes().length;
        if (this.getCustomRenderList && (ae = this.getCustomRenderList(ee, Re, ne)), ae) le = ae.length, Me = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Qe && !this._engine.isWebGPU) return Re;
          this._defaultRenderListPrepared = !0, ae = Re, le = ne, Me = !this.renderList || this.forceLayerMaskCheck
        }
        const Ye = je.activeCamera,
          re = this.cameraForLOD ?? Ye,
          oe = je.getBoundingBoxRenderer?.();
        if (je._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && oe) {
            oe.reset();
            for (let ee = 0; ee < this._activeBoundingBoxes.length; ee++) {
              const Qe = this._activeBoundingBoxes.data[ee];
              oe.renderList.push(Qe)
            }
          }
          return ae
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), oe && oe.reset(), this.renderMeshes) {
          const ee = je.getRenderId(),
            Qe = je.getFrameId();
          for (let Re = 0; Re < le; Re++) {
            const le = ae[Re];
            if (le && !le.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(le, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!le.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let ae, Re;
              if (re) {
                const ee = le._internalAbstractMeshDataInfo._currentLOD.get(re);
                ee && ee[1] === Qe ? ae = ee[0] : (ae = je.customLODSelector ? je.customLODSelector(le, re) : le.getLOD(re), ee ? (ee[0] = ae, ee[1] = Qe) : le._internalAbstractMeshDataInfo._currentLOD.set(re, [ae, Qe]))
              } else ae = le;
              if (!ae) continue;
              if (ae !== le && 0 !== ae.billboardMode && ae.computeWorldMatrix(), ae._preActivateForIntermediateRendering(ee), Re = !(!Me || !Ye) && 0 === (le.layerMask & Ye.layerMask), le.isEnabled() && le.isVisible && le.fT && !Re) {
                if (this._activeMeshes.push(le), ae._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, ae !== le && ae._activate(ee, !0), this.enableBoundingBoxRendering && oe && oe._preActiveMesh(le), le._activate(ee, !0) && le.fT.length) {
                  le.OE ? le._internalAbstractMeshDataInfo._actAsRegularMesh && (ae = le) : ae._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, ae._internalAbstractMeshDataInfo._isActiveIntermediate = !0, je._prepareSkeleton(ae);
                  for (let ee = 0; ee < ae.fT.length; ee++) {
                    const Qe = ae.fT[ee];
                    this.enableBoundingBoxRendering && oe && oe._evaluateSubMesh(le, Qe), this._renderingManager.dispatch(Qe, ae)
                  }
                }
                le._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && oe && Qe)
          for (let Ke = 0; Ke < oe.renderList.length; Ke++) {
            const ee = oe.renderList.data[Ke];
            this._activeBoundingBoxes.push(ee)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ee = this.particleSystemList || je.pT;
          for (let Qe = 0; Qe < ee.length; Qe++) {
            const je = ee[Qe],
              le = je.emitter;
            je.isStarted() && le && (!le.position || le.isEnabled()) && this._renderingManager.dispatchParticles(je)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return ae
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ee, Qe, je, le)
      }
      setRenderingAutoClearDepthStencil(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ee, Qe, je, le), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ee = new fe(this.name, this._scene, this.options);
        return this.renderList && (ee.renderList = this.renderList.slice(0)), ee
      }
      dispose() {
        const ee = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Qe = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let je = 0; je < Qe; je++) {
          const Qe = ee[je];
          Qe && void 0 !== Qe.getMaterialForRenderPass(this.renderPassId) && Qe.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const je of this._sceneUBOs) je.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === fe.REFRESHRATE_RENDER_ONCE && (this.refreshRate = fe.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    fe.REFRESHRATE_RENDER_ONCE = 0, fe.REFRESHRATE_RENDER_ONEVERYFRAME = 1, fe.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Ne = je(44307);
    class Pe extends ae.d {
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
      setMaterialForRendering(ee, Qe) {
        this._objectRenderer.setMaterialForRendering(ee, Qe)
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
        const Qe = this.yE();
        Qe && Qe.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ee, Qe, je) {
        let Re, ne, re = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          oe = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ke = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          ie = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Ae = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : ae.d.TRILINEAR_SAMPLINGMODE,
          we = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Ne = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Pe = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          me = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          pe = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          ce = arguments.length > 13 ? arguments[13] : void 0,
          ve = arguments.length > 14 ? arguments[14] : void 0,
          Se = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          he = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Ge = !0,
          Fe = !1;
        if ("object" === typeof re) {
          const ee = re;
          re = !!ee.generateMipMaps, oe = ee.doNotChangeAspectRatio ?? !0, Ke = ee.type ?? 0, ie = !!ee.isCube, Ae = ee.samplingMode ?? ae.d.TRILINEAR_SAMPLINGMODE, we = ee.generateDepthBuffer ?? !0, Ne = !!ee.generateStencilBuffer, Pe = !!ee.isMulti, me = ee.format ?? 5, pe = !!ee.delayAllocation, ce = ee.samples, ve = ee.creationFlags, Se = !!ee.noColorAttachment, he = !!ee.useSRGBBuffer, Re = ee.colorAttachment, Ge = ee.gammaSpace ?? Ge, ne = ee.existingObjectRenderer, Fe = !!ee.enableClusteredLights
        }
        if (super(null, je, !re, void 0, Ae, void 0, void 0, void 0, void 0, me), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new le.e, this.onAfterUnbindObservable = new le.e, this.onClearObservable = new le.e, this.onResizeObservable = new le.e, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Me.q.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(je = this.yE())) return;
        const ge = this.yE().Dw();
        this._gammaSpace = Ge, this._coordinatesMode = ae.d.PROJECTION_MODE, this.name = ee, this.isRenderTarget = !0, this._initialSizeParameter = Qe, this._dontDisposeObjectRenderer = !!ne, this._processSizeParameter(Qe), this._objectRenderer = ne ?? new fe(ee, je, {
          numPasses: ie ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: oe,
          enableClusteredLights: Fe
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ee = this._scene;
          if (!this._disableEngineStages)
            for (const Qe of ee._beforeRenderTargetClearStage) Qe.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ge) : this.skipInitialClear || ge.clear(this.clearColor ?? ee.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ee.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Qe of ee._beforeRenderTargetDrawStage) Qe.action(this, this._currentFaceIndex, this._currentLayer);
          ge._debugPushGroup && ge._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (ge._debugPopGroup && ge._debugPopGroup(), !this._disableEngineStages)
            for (const Qe of this._scene._afterRenderTargetDrawStage) Qe.action(this, this._currentFaceIndex, this._currentLayer);
          const ee = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Qe of this._scene._afterRenderTargetPostProcessStage) Qe.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ee), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), ge) : Ye.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ge) : this.skipInitialClear || ge.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = ge.onResizeObservable.add((() => {})), this._generateMipMaps = !!re, this._doNotChangeAspectRatio = oe, Pe || (this._renderTargetOptions = {
          generateMipMaps: re,
          type: Ke,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: we,
          generateStencilBuffer: Ne,
          samples: ce,
          creationFlags: ve,
          noColorAttachment: Se,
          useSRGBBuffer: he,
          colorAttachment: Re,
          label: this.name
        }, this.samplingMode === ae.d.NEAREST_SAMPLINGMODE && (this.wrapU = ae.d.CLAMP_ADDRESSMODE, this.wrapV = ae.d.CLAMP_ADDRESSMODE), pe || (ie ? (this._renderTarget = je.Dw().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = ae.d.INVCUBIC_MODE, this._textureMatrix = Me.b.Identity()) : this._renderTarget = je.Dw().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== ce && (this.samples = ce)))
      }
      createDepthStencilTexture() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          ae = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ee, Qe, je, le, Me, ae)
      }
      _processSizeParameter(ee) {
        if (ee.ratio) {
          this._sizeRatio = ee.ratio;
          const Qe = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Qe.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Qe.getRenderHeight(), this._sizeRatio)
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
          const ee = this.yE();
          if (!ee) return;
          this._postProcessManager = new Re.e(ee), this._postProcesses = new Array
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
        const Qe = this._postProcesses.indexOf(ee); - 1 !== Qe && (this._postProcesses.splice(Qe, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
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
        const Qe = this._size.depth;
        return Qe || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ee) {
        const Qe = Math.max(1, this.getRenderSize() * ee);
        this.resize(Qe)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ee) {
        const Qe = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const je = this.yE();
        je && (this._processSizeParameter(ee), this._renderTarget = Qe ? je.Dw().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : je.Dw().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ee, Qe)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => je(57636))).then((ee => this._dumpTools = ee))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ee = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ee
      }
      _render() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = this.yE();
        if (!je) return;
        void 0 !== this.useCameraPostProcesses && (ee = this.useCameraPostProcesses);
        const le = je.Dw();
        if (le._debugPushGroup && le._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Me = 0; Me < 6; Me++) this._renderToTarget(Me, ee, Qe), je.incrementRenderId(), je.resetCachedMaterial();
          else this._renderToTarget(0, ee, Qe);
        else
          for (let Me = 0; Me < this.getRenderLayers(); Me++) this._renderToTarget(0, ee, Qe, Me), je.incrementRenderId(), je.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), le._debugPopGroup && le._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ee, Qe) {
        const je = ee * Qe,
          le = (0, ne.n)(je + 16384 / (128 + je));
        return Math.min((0, ne.d)(ee), le)
      }
      _bindFrameBuffer() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const je = this.yE();
        if (!je) return;
        const le = je.Dw();
        this._renderTarget && le.bindFramebuffer(this._renderTarget, this.isCube ? ee : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Qe)
      }
      _unbindFrameBuffer(ee, Qe) {
        this._renderTarget && ee.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Qe)
        }))
      }
      _prepareFrame(ee, Qe, je, le) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Qe, je) : le && ee.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Qe, je)
      }
      _renderToTarget(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Me = this.yE();
        if (!Me) return;
        const ae = Me.Dw();
        this._currentFaceIndex = ee, this._currentLayer = le, this._currentUseCameraPostProcess = Qe, this._currentDumpForDebug = je, this._prepareFrame(Me, ee, le, Qe), this._objectRenderer.render(ee + le, !0), this._unbindFrameBuffer(ae, ee), this._texture && this.isCube && 5 === ee && ae.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ee, Qe, je, le)
      }
      setRenderingAutoClearDepthStencil(ee, Qe) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ee, Qe)
      }
      clone() {
        const ee = this.getSize(),
          Qe = new Pe(this.name, ee, this.yE(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Qe.hasAlpha = this.hasAlpha, Qe.level = this.level, Qe.coordinatesMode = this.coordinatesMode, this.renderList && (Qe.renderList = this.renderList.slice(0)), Qe
      }
      serialize() {
        if (!this.name) return null;
        const ee = super.serialize();
        if (ee.renderTargetSize = this.getRenderSize(), ee.renderList = [], this.renderList)
          for (let Qe = 0; Qe < this.renderList.length; Qe++) ee.renderList.push(this.renderList[Qe].id);
        return ee
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.yE().Dw().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ee = this.yE();
        if (!ee) return;
        let Qe = ee.customRenderTargets.indexOf(this);
        Qe >= 0 && ee.customRenderTargets.splice(Qe, 1);
        for (const je of ee.cameras) Qe = je.customRenderTargets.indexOf(this), Qe >= 0 && je.customRenderTargets.splice(Qe, 1);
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
    Pe.REFRESHRATE_RENDER_ONCE = fe.REFRESHRATE_RENDER_ONCE, Pe.REFRESHRATE_RENDER_ONEVERYFRAME = fe.REFRESHRATE_RENDER_ONEVERYFRAME, Pe.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = fe.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Pe.prototype, "noPrePassRenderer") || Object.defineProperty(Pe.prototype, "noPrePassRenderer", (0, Ne.h)("RenderTargetTexture", "noPrePassRenderer"))
  },
  57611: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re,
      f: () => oe
    });
    var le = je(44558),
      Me = je(41958),
      ae = je(40942),
      Re = je(44281),
      ne = je(44746);
    const Ye = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class re {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye;
        this._fullscreenViewport = new Me.b(0, 0, 1, 1);
        const je = Qe.positions ?? Ye.positions,
          ae = Qe.indices ?? Ye.indices;
        this.engine = ee, this._vertexBuffers = {
          [le.m.PositionKind]: new le.m(ee, je, le.m.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ee.createIndexBuffer(ae), this._indexBufferLength = ae.length, this._onContextRestoredObserver = ee.Zw.add((() => {
          this._indexBuffer = ee.createIndexBuffer(ae);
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Qe, this.engine.stencilState.stencilTest = je, this.engine.enableEffect(ee.drawWrapper), this.bindBuffers(ee.effect), ee.onApplyObservable.notifyObservers({})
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ee.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const je = null === Qe ? null : this._isRenderTargetTexture(Qe) ? Qe.renderTarget : Qe;
        je && this.engine.bindFramebuffer(je), this.applyEffectWrapper(ee), this.draw(), je && this.engine.unBindFramebuffer(je), this.restoreStates()
      }
      dispose() {
        const ee = this._vertexBuffers[le.m.PositionKind];
        ee && (ee.dispose(), delete this._vertexBuffers[le.m.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.Zw.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class oe {
      static RegisterShaderCodeProcessing(ee, Qe) {
        Qe ? oe._CustomShaderCodeProcessing[ee ?? ""] = Qe : delete oe._CustomShaderCodeProcessing[ee ?? ""]
      }
      static _GetShaderCodeProcessing(ee) {
        return oe._CustomShaderCodeProcessing[ee] ?? oe._CustomShaderCodeProcessing[""]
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
        this.alphaMode = 0, this.onEffectCreatedObservable = new ae.e(void 0, !0), this.onApplyObservable = new ae.e, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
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
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.Zw.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new ne.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Qe = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Qe, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          le = arguments.length > 2 ? arguments[2] : void 0,
          Me = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Me && this._importPromises.push(...Me);
        const ae = this.options.engine.isWebGPU && !oe.ForceGLSL;
        this._gatherImports(ae, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(ae && this._webGPUReady ? je.e(726).then((() => je(68322))) : je.e(715).then((() => je(68159)))), void 0 !== le && le(ae, this._importPromises), ae && this._webGPUReady && (this.options.shaderLanguage = 1), ee || this.updateEffect(Qe)
      }
      updateEffect() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          le = arguments.length > 3 ? arguments[3] : void 0,
          Me = arguments.length > 4 ? arguments[4] : void 0,
          ae = arguments.length > 5 ? arguments[5] : void 0,
          ne = arguments.length > 6 ? arguments[6] : void 0,
          Ye = arguments.length > 7 ? arguments[7] : void 0;
        const re = oe._GetShaderCodeProcessing(this.name);
        if (re?.defineCustomBindings) {
          const le = Qe?.slice() ?? [];
          le.push(...this.options.uniforms);
          const Me = je?.slice() ?? [];
          Me.push(...this.options.samplers), ee = re.defineCustomBindings(this.name, ee, le, Me), Qe = le, je = Me
        }
        this.options.defines = ee || "";
        const Ke = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let ie;
        ie = this.options.extraInitializationsAsync ? async () => {
          await (Ke?.()), await this.options.extraInitializationsAsync()
        }: Ke, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: ne ?? this._shaderPath.vertex,
          fragment: Ye ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Qe || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: je || this.options.samplers,
          defines: null !== ee ? ee : "",
          fallbacks: null,
          onCompiled: Me ?? this.options.onCompiled,
          onError: ae ?? null,
          indexParameters: le || this.options.indexParameters,
          processCodeAfterIncludes: re?.processCodeAfterIncludes ? (ee, Qe) => re.processCodeAfterIncludes(this.name, ee, Qe) : null,
          processFinalCode: re?.processFinalCode ? (ee, Qe) => re.processFinalCode(this.name, ee, Qe) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: ie
        }, this.options.engine) : this._drawWrapper.effect = new Re.c(this._shaderPath, this.options.attributeNames, Qe || this.options.uniforms, je || this.options.samplerNames, this.options.engine, ee, void 0, Me || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, ie), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ee && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), oe._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.Dw().Zw.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    oe.ForceGLSL = !1, oe._CustomShaderCodeProcessing = {}
  },
  57636: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      Dispose: () => me,
      DumpData: () => Pe,
      DumpDataAsync: () => Ne,
      DumpFramebuffer: () => fe,
      DumpTools: () => pe,
      EncodeImageAsync: () => we,
      RegisterDumpTools: () => ve
    });
    var le = je(44416),
      Me = je(57611),
      ae = je(44522),
      Re = je(40951),
      ne = je(40933),
      Ye = je(42668),
      re = je(44479),
      oe = je(44419);
    let Ke = null;
    async function ie() {
      return Ke || (Ke = async function() {
        const ee = ne.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ee instanceof OffscreenCanvas && Ye.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Qe
        } = await Promise.resolve().then((() => je(44273)));
        if (!Qe.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const le = new Qe(ee, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        ne.b.Instances.pop(), ne.b.OnEnginesDisposedObservable.add((ee => {
          le && ee !== le && !le.mq && 0 === ne.b.Instances.length && me()
        })), le.getCaps().parallelShaderCompile = void 0;
        const ae = new Me.e(le),
          {
            passPixelShader: Re
          } = await je.e(734).then((() => je(68373))),
          re = new Me.f({
            engine: le,
            name: Re.name,
            fragmentShader: Re.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ee,
          dumpEngine: {
            engine: le,
            renderer: ae,
            wrapper: re
          }
        }
      }()), await Ke
    }
    let Ae = (() => {
      var ee;
      let Qe, je = [];
      return ee = class {
        static async EncodeImageAsync(ee, Qe, je, le, Me, Re) {
          const ne = await ie(),
            Ye = ne.dumpEngine;
          Ye.engine.setSize(Qe, je, !0);
          const re = Ye.engine.createRawTexture(ee, Qe, je, 5, !1, !Me, 1);
          return Ye.renderer.setViewport(), Ye.renderer.applyEffectWrapper(Ye.wrapper), Ye.wrapper.effect._bindTexture("textureSampler", re), Ye.renderer.draw(), re.dispose(), await new Promise(((ee, Qe) => {
            ae.f.ToBlob(ne.canvas, (je => {
              je ? ee(je) : Qe(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), le, Re)
          }))
        }
      }, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [oe.f], (0, le.h)(ee, null, Qe, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ee => "EncodeImageAsync" in ee,
            get: ee => ee.EncodeImageAsync
          },
          metadata: Me
        }, null, je), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        }), (0, le.k)(ee, je)
      })(), ee
    })();
    const we = Ae.EncodeImageAsync;
    async function fe(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        ae = arguments.length > 5 ? arguments[5] : void 0,
        Re = arguments.length > 6 ? arguments[6] : void 0;
      const ne = await je.readPixels(0, 0, ee, Qe);
      Pe(ee, Qe, new Uint8Array(ne.buffer), le, Me, ae, !0, void 0, Re)
    }
    async function Ne(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Me = arguments.length > 4 ? arguments[4] : void 0,
        ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        oe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ke = arguments.length > 7 ? arguments[7] : void 0;
      if (je instanceof Float32Array) {
        const ee = new Uint8Array(je.length);
        let Qe = je.length;
        for (; Qe--;) {
          const le = je[Qe];
          ee[Qe] = Math.round(255 * (0, Re.Clamp)(le))
        }
        je = ee
      }
      const ie = await Ae.EncodeImageAsync(je, ee, Qe, le, ne, Ke);
      void 0 !== Me && ae.f.DownloadBlob(ie, Me), ie.type !== le && Ye.d.Warn(`DumpData: The requested mimeType '${le}' is not supported. The result has mimeType '${ie.type}' instead.`);
      const we = await ie.arrayBuffer();
      return oe ? we : `data:${le};base64,${(0,re.h)(we)}`
    }

    function Pe(ee, Qe, je, le) {
      let Me = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Me || le || (Me = ""), Ne(ee, Qe, je, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Me, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ee => {
        le && le(ee)
      }))
    }

    function me() {
      Ke && (Ke?.then((ee => {
        ee.canvas instanceof HTMLCanvasElement && ee.canvas.remove(), ee.dumpEngine && (ee.dumpEngine.engine.dispose(), ee.dumpEngine.renderer.dispose(), ee.dumpEngine.wrapper.dispose())
      })), Ke = null)
    }
    const pe = {
      DumpData: Pe,
      DumpDataAsync: Ne,
      DumpFramebuffer: fe,
      Dispose: me
    };
    let ce = !1;

    function ve() {
      if (ce) return;
      ce = !0;
      ae.f.DumpData = Pe, ae.f.DumpDataAsync = Ne, ae.f.DumpFramebuffer = fe
    }
  },
  57622: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ae,
      h: () => we,
      i: () => fe
    });
    var le = je(44912),
      Me = je(57627),
      ae = je(44416),
      Re = je(57604),
      ne = je(44441),
      Ye = je(57634),
      re = je(44419);
    class oe extends Re.e {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(ee, Qe) {
        let je = arguments.length > 4 ? arguments[4] : void 0;
        const le = {
          size: "number" === typeof Qe ? Qe : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: je,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...Qe
        };
        super(ee, Ye.e.FragmentUrl, {
          effectWrapper: "number" !== typeof Qe && Qe.effectWrapper ? void 0 : new Ye.e(ee, je, le),
          ...le
        })
      }
      static _Parse(ee, Qe, je, le) {
        return ne.c.Parse((() => new oe(ee.name, ee.options, Qe, ee.renderTargetSamplingMode, ee._engine, ee.reusable)), ee, je, le)
      }
    }(() => {
      var ee;
      let Qe, je = Re.e,
        le = [];
      ee = class extends je {
        get face() {
          return this._effectWrapper.face
        }
        set face(ee) {
          this._effectWrapper.face = ee
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ee, Qe) {
          let je = arguments.length > 4 ? arguments[4] : void 0;
          const Me = {
            size: "number" === typeof Qe ? Qe : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: je,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Qe
          };
          super(ee, Ye.e.FragmentUrl, {
            effectWrapper: "number" !== typeof Qe && Qe.effectWrapper ? void 0 : new Ye.c(ee, je, Me),
            ...Me
          }), (0, ae.k)(this, le)
        }
        static _Parse(Qe, je, le, Me) {
          return ne.c.Parse((() => new ee(Qe.name, Qe.options, je, Qe.renderTargetSamplingMode, Qe._engine, Qe.reusable)), Qe, le, Me)
        }
      }, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(je[Symbol.metadata] ?? null) : void 0;
        Qe = [(0, re.J)()], (0, ae.h)(ee, null, Qe, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ee => "face" in ee,
            get: ee => ee.face
          },
          metadata: Me
        }, null, le), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })()
    })();
    var Ke = je(40951),
      ie = je(44495);

    function Ae(ee, Qe, je, le, Me, ae, ne, Ye) {
      const re = Qe.Dw();
      return Qe.isReady = !1, Me = Me ?? Qe.samplingMode, le = le ?? Qe.type, ae = ae ?? Qe.format, ne = ne ?? Qe.width, Ye = Ye ?? Qe.height, -1 === le && (le = 0), new Promise((oe => {
        const Ke = new Re.e("postprocess", ee, null, null, 1, null, Me, re, !1, void 0, le, void 0, null, !1, ae);
        Ke.externalTextureSamplerBinding = !0;
        const ie = re.createRenderTargetTexture({
          width: ne,
          height: Ye
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: Me,
          type: le,
          format: ae
        });
        Ke.onEffectCreatedObservable.addOnce((ee => {
          ee.executeWhenCompiled((() => {
            Ke.onApply = ee => {
              ee._bindTexture("textureSampler", Qe), ee.setFloat2("scale", 1, 1)
            }, je.postProcessManager.directRender([Ke], ie, !0), re.restoreDefaultFramebuffer(), re._releaseTexture(Qe), Ke && Ke.dispose(), ie._swapAndDie(Qe), Qe.type = le, Qe.format = 5, Qe.isReady = !0, oe(Qe)
          }))
        }))
      }))
    }
    async function we(ee, Qe, ae) {
      let ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        oe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(ee) {
        if (ee.isReady()) return;
        if (ee.loadingError) throw new Error(ee.errorObject?.message || `Texture ${ee.name} errored while loading.`);
        const Qe = ee.onLoadObservable;
        if (Qe) return await new Promise((ee => Qe.addOnce((() => ee()))));
        const je = ee._texture?.onLoadedObservable;
        if (je) return await new Promise((ee => je.addOnce((() => ee()))));
        throw new Error(`Cannot determine readiness of texture ${ee.name}.`)
      }(ee);
      const ie = ee.getInternalTexture(),
        Ae = ee.is3D || !!ie?.is3D,
        {
          width: we,
          height: fe
        } = ee.getSize(),
        Ne = Qe ?? we,
        Pe = ae ?? fe;
      if (re || Ae || function(ee) {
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
        }(ee.textureFormat) || Ne !== we || Pe !== fe) {
        if (ee.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${re?"RTT":"compression"} is not supported.`);
        return await async function(ee, Qe, ae, ne, Ye) {
          let re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const oe = ee.yE(),
            Ke = oe.Dw(),
            ie = ee.getInternalTexture(),
            Ae = ee.is3D || !!ie?.is3D;
          let we;
          if (Ke.isWebGPU ? Ae ? await je.e(730).then((() => je(68349))) : ee.isCube ? await je.e(731).then((() => je(68355))) : await je.e(732).then((() => je(68361))) : Ae ? await je.e(727).then((() => je(68335))) : ee.isCube ? await je.e(728).then((() => je(68343))) : await je.e(729).then((() => je(68346))), Ae) we = new Re.e("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: le.d.NEAREST_NEAREST_MIPNEAREST,
            engine: Ke,
            shaderLanguage: Ke.isWebGPU ? 1 : 0
          });
          else if (ee.isCube) {
            const ee = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            we = new Re.e("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: le.d.NEAREST_NEAREST_MIPNEAREST,
              engine: Ke,
              defines: ee[ne],
              shaderLanguage: Ke.isWebGPU ? 1 : 0
            })
          } else we = new Re.e("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: le.d.NEAREST_NEAREST_MIPNEAREST,
            engine: Ke,
            shaderLanguage: Ke.isWebGPU ? 1 : 0
          });
          await new Promise((ee => {
            we.onEffectCreatedObservable.addOnce((Qe => {
              Qe.executeWhenCompiled((() => {
                ee(0)
              }))
            }))
          }));
          const fe = new Me.b("temp", {
            width: Qe,
            height: ae
          }, oe, !1);
          we.onApply = function(Qe) {
            Qe.setTexture("textureSampler", ee), Qe.setFloat("lod", Ye), Qe.setInt("gamma", ee.gammaSpace ? 1 : 0), Ae && Qe.setFloat("slice", re)
          };
          try {
            if (fe.renderTarget && ie) {
              const je = ie.samplingMode;
              0 !== Ye ? ee.updateSamplingMode(le.d.NEAREST_NEAREST_MIPNEAREST) : ee.updateSamplingMode(le.d.NEAREST_NEAREST), oe.postProcessManager.directRender([we], fe.renderTarget, !0), ee.updateSamplingMode(je);
              const Me = await Ke.readPixels(0, 0, Qe, ae),
                Re = new Uint8Array(Me.buffer, Me.byteOffset, Me.byteLength);
              return Ke.unBindFramebuffer(fe.renderTarget), Re
            }
            throw Error("Render to texture failed.")
          } finally {
            fe.dispose(), we.dispose()
          }
        }(ee, Ne, Pe, ne, Ye, oe)
      }
      let me = await ee.readPixels(ne, Ye);
      if (!me) throw new Error(`Failed to read pixels from texture ${ee.name}.`);
      if (me instanceof Float32Array) {
        const ee = new Uint8Array(me.length);
        let Qe = me.length;
        for (; Qe--;) {
          const je = me[Qe];
          ee[Qe] = Math.round(255 * (0, Ke.Clamp)(je))
        }
        me = ee
      }
      const pe = Ne * Pe,
        ce = 4 * pe;
      if (me.length !== ce) {
        const ee = 0 === pe ? 0 : me.length / pe;
        if (1 === ee || 2 === ee || 3 === ee) {
          const Qe = new Uint8Array(ce);
          for (let je = 0, le = 0, Me = 0; je < pe; je++, Me += 4) {
            const je = me[le++];
            if (1 === ee) {
              Qe[Me] = je, Qe[Me + 1] = je, Qe[Me + 2] = je, Qe[Me + 3] = 255;
              continue
            }
            const ae = me[le++];
            2 !== ee ? (Qe[Me] = je, Qe[Me + 1] = ae, Qe[Me + 2] = me[le++], Qe[Me + 3] = 255) : (Qe[Me] = je, Qe[Me + 1] = ae, Qe[Me + 2] = 0, Qe[Me + 3] = 255)
          }
          return Qe
        }
      }
      return me
    }
    const fe = {
      CreateResizedCopy: function(ee, Qe, je) {
        let ae = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Re = ee.yE(),
          ne = Re.Dw(),
          Ye = new Me.b("resized" + ee.name, {
            width: Qe,
            height: je
          }, Re, !ee.noMipmap, !0, ee._texture.type, !1, ee.samplingMode, !1);
        Ye.wrapU = ee.wrapU, Ye.wrapV = ee.wrapV, Ye.uOffset = ee.uOffset, Ye.vOffset = ee.vOffset, Ye.uScale = ee.uScale, Ye.vScale = ee.vScale, Ye.uAng = ee.uAng, Ye.vAng = ee.vAng, Ye.wAng = ee.wAng, Ye.coordinatesIndex = ee.coordinatesIndex, Ye.level = ee.level, Ye.anisotropicFilteringLevel = ee.anisotropicFilteringLevel, Ye._texture.isReady = !1, ee.wrapU = le.d.CLAMP_ADDRESSMODE, ee.wrapV = le.d.CLAMP_ADDRESSMODE;
        const re = new oe("pass", 1, null, ae ? le.d.BILINEAR_SAMPLINGMODE : le.d.NEAREST_SAMPLINGMODE, ne, !1, 0);
        return re.externalTextureSamplerBinding = !0, re.onEffectCreatedObservable.addOnce((Qe => {
          Qe.executeWhenCompiled((() => {
            re.onApply = function(Qe) {
              Qe.setTexture("textureSampler", ee)
            };
            const Qe = Ye.renderTarget;
            Qe && (Re.postProcessManager.directRender([re], Qe), ne.unBindFramebuffer(Qe), Ye.disposeFramebufferObjects(), re.dispose(), Ye.getInternalTexture().isReady = !0)
          }))
        })), Ye
      },
      ApplyPostProcess: Ae,
      ToHalfFloat: ie.k,
      FromHalfFloat: ie.d,
      GetTextureDataAsync: we
    }
  },
  57604: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => we
    });
    var le = je(44416),
      Me = je(44532),
      ae = je(40942),
      Re = je(40916),
      ne = je(44281),
      Ye = je(44419),
      re = je(44441),
      oe = je(40959),
      Ke = je(44325),
      ie = je(44362),
      Ae = je(57611);
    let we = (() => {
        var ee;
        let Qe, ne, Ke, we, fe, Pe, me, pe, ce, ve, Se, he, Ge, Fe, ge, te, Be = [],
          ze = [],
          Le = [],
          Te = [],
          Ue = [],
          qe = [],
          Je = [],
          We = [],
          Ce = [],
          ye = [],
          Ie = [],
          He = [],
          se = [],
          be = [],
          de = [],
          ke = [],
          Oe = [],
          Xe = [],
          xe = [],
          Ee = [],
          Ve = [],
          ue = [],
          Ze = [],
          De = [],
          eQ = [],
          QQ = [],
          jQ = [],
          lQ = [],
          MQ = [];
        return ee = class {
          static get ForceGLSL() {
            return Ae.f.ForceGLSL
          }
          static set ForceGLSL(ee) {
            Ae.f.ForceGLSL = ee
          }
          static RegisterShaderCodeProcessing(ee, Qe) {
            Ae.f.RegisterShaderCodeProcessing(ee, Qe)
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
            return this.TQe
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.fle(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Qe, je, ne, Ye, re, oe) {
            let Ke = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              ie = arguments.length > 7 ? arguments[7] : void 0,
              we = arguments.length > 8 ? arguments[8] : void 0,
              fe = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Pe = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              me = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              pe = arguments.length > 12 ? arguments[12] : void 0,
              ce = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              ve = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Se = arguments.length > 15 ? arguments[15] : void 0,
              he = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, le.k)(this, Be), null), this.uniqueId = (0, le.k)(this, ze, void 0), this.width = ((0, le.k)(this, Le), (0, le.k)(this, Te, -1)), this.height = ((0, le.k)(this, Ue), (0, le.k)(this, qe, -1)), this.nodeMaterialSource = ((0, le.k)(this, Je), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, le.k)(this, We, void 0), this.clearColor = ((0, le.k)(this, Ce), (0, le.k)(this, ye, void 0)), this.autoClear = ((0, le.k)(this, Ie), (0, le.k)(this, He, !0)), this.forceAutoClearInAlphaMode = ((0, le.k)(this, se), (0, le.k)(this, be, !1)), this.alphaConstants = ((0, le.k)(this, de), (0, le.k)(this, ke, void 0)), this.animations = ((0, le.k)(this, Oe), []), this.enablePixelPerfectMode = (0, le.k)(this, Xe, !1), this.forceFullscreenViewport = ((0, le.k)(this, xe), (0, le.k)(this, Ee, !0)), this.inspectableCustomProperties = (0, le.k)(this, Ve), this.scaleMode = (0, le.k)(this, ue, 1), this.alwaysForcePOT = ((0, le.k)(this, Ze), (0, le.k)(this, De, !1)), this._samples = ((0, le.k)(this, eQ), (0, le.k)(this, QQ, 1)), this.adaptScaleToCurrentViewport = ((0, le.k)(this, jQ), (0, le.k)(this, lQ, !1)), this.doNotSerialize = ((0, le.k)(this, MQ), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Me.i(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Re.o(1, 1), this._texelSize = Re.o.Zero(), this.onActivateObservable = new ae.e, this.onSizeChangedObservable = new ae.e, this.onApplyObservable = new ae.e, this.onBeforeRenderObservable = new ae.e, this.onAfterRenderObservable = new ae.e, this.sE = new ae.e, Ne();
            let Ge, Fe = 1,
              ge = null;
            if (ne && !Array.isArray(ne)) {
              const ee = ne;
              ne = ee.uniforms ?? null, Ye = ee.samplers ?? null, Fe = ee.size ?? 1, oe = ee.camera ?? null, Ke = ee.samplingMode ?? 1, ie = ee.engine, we = ee.reusable, fe = Array.isArray(ee.defines) ? ee.defines.join("\n") : ee.defines ?? null, Pe = ee.textureType ?? 0, me = ee.vertexUrl ?? "postprocess", pe = ee.indexParameters, ce = ee.blockCompilation ?? !1, ve = ee.textureFormat ?? 5, Se = ee.shaderLanguage ?? 0, ge = ee.uniformBuffers ?? null, he = ee.extraInitializations, Ge = ee.effectWrapper
            } else re && (Fe = "number" === typeof re ? re : {
              width: re.width,
              height: re.height
            });
            if (this._useExistingThinPostProcess = !!Ge, this._effectWrapper = Ge ?? new Ae.f({
                name: Qe,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: je,
                engine: ie || oe?.yE().Dw(),
                uniforms: ne,
                samplers: Ye,
                uniformBuffers: ge,
                defines: fe,
                vertexUrl: me,
                indexParameters: pe,
                blockCompilation: !0,
                shaderLanguage: Se,
                extraInitializations: void 0
              }), this.name = Qe, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != oe ? (this.TQe = oe, this._scene = oe.yE(), oe.attachPostProcess(this), this._engine = this._scene.Dw(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : ie && (this._engine = ie, this._engine.postProcesses.push(this)), this._options = Fe, this.renderTargetSamplingMode = Ke || 1, this._reusable = we || !1, this._textureType = Pe, this._textureFormat = ve, this._shaderLanguage = Se || 0, this._samplers = Ye || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = je, this._vertexUrl = me, this._parameters = ne || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = ge || [], this._indexParameters = pe, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Qe = [];
              this._gatherImports(this._engine.isWebGPU && !ee.ForceGLSL, Qe), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(ce, fe, he, Qe)
            }
          }
          _gatherImports() {
            let ee = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ee.push(Promise.all([je.e(726).then((() => je(68322)))])) : ee.push(Promise.all([je.e(715).then((() => je(68159)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          Dw() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(ee) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ee, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Me.i(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              le = arguments.length > 3 ? arguments[3] : void 0,
              Me = arguments.length > 4 ? arguments[4] : void 0,
              ae = arguments.length > 5 ? arguments[5] : void 0,
              Re = arguments.length > 6 ? arguments[6] : void 0,
              ne = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ee, Qe, je, le, Me, ae, Re, ne), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ee, Qe) {
            let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Me = 0; Me < this._textureCache.length; Me++)
              if (this._textureCache[Me].texture.width === ee.width && this._textureCache[Me].texture.height === ee.height && this._textureCache[Me].postProcessChannel === je && this._textureCache[Me].texture._generateDepthBuffer === Qe.generateDepthBuffer && this._textureCache[Me].texture.samples === Qe.samples) return this._textureCache[Me].texture;
            const le = this._engine.createRenderTargetTexture(ee, Qe);
            return this._textureCache.push({
              texture: le,
              postProcessChannel: je,
              lastUsedRenderId: -1
            }), le
          }
          _flushTextureCache() {
            const ee = this._renderId;
            for (let Qe = this._textureCache.length - 1; Qe >= 0; Qe--)
              if (ee - this._textureCache[Qe].lastUsedRenderId > 100) {
                let ee = !1;
                for (let je = 0; je < this._textures.length; je++)
                  if (this._textures.data[je] === this._textureCache[Qe].texture) {
                    ee = !0;
                    break
                  } ee || (this._textureCache[Qe].texture.dispose(), this._textureCache.splice(Qe, 1))
              }
          }
          resize(ee, Qe) {
            let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ee, this.height = Qe;
            let ae = null;
            if (je)
              for (let Ye = 0; Ye < je._postProcesses.length; Ye++)
                if (null !== je._postProcesses[Ye]) {
                  ae = je._postProcesses[Ye];
                  break
                } const Re = {
                width: this.width,
                height: this.height
              },
              ne = {
                generateMipMaps: le,
                generateDepthBuffer: Me || ae === this,
                generateStencilBuffer: (Me || ae === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Re, ne, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Re, ne, 1)), this._texelSize.fle(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ee;
            if (this._shareOutputWithPostProcess) ee = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ee = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Qe;
              ee = this.inputTexture;
              for (let je = 0; je < this._textureCache.length; je++)
                if (this._textureCache[je].texture === ee) {
                  Qe = this._textureCache[je];
                  break
                } Qe && (Qe.lastUsedRenderId = this._renderId)
            }
            return ee
          }
          activate(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              je = arguments.length > 2 ? arguments[2] : void 0;
            const le = null === ee || void 0 !== ee.cameraRigMode ? ee || this.TQe : null,
              Me = le?.yE() ?? ee,
              ae = Me.Dw(),
              Re = ae.getCaps().maxTextureSize,
              ne = (Qe ? Qe.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Ye = (Qe ? Qe.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let re = this._options.width || ne,
              oe = this._options.height || Ye;
            const Ke = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Ae = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ee = ae.currentViewport;
                ee && (re *= ee.width, oe *= ee.height)
              }(Ke || this.alwaysForcePOT) && (this._options.width || (re = ae.needPOTTextures ? (0, ie.g)(re, Re, this.scaleMode) : re), this._options.height || (oe = ae.needPOTTextures ? (0, ie.g)(oe, Re, this.scaleMode) : oe)), this.width === re && this.height === oe && (Ae = this._getTarget()) || this.resize(re, oe, le, Ke, je), this._textures.forEach((ee => {
                ee.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ee, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Ae || (Ae = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.fle(ne / re, Ye / oe), this._engine.bindFramebuffer(Ae, 0, ne, Ye, this.forceFullscreenViewport)) : (this._scaleRatio.fle(1, 1), this._engine.bindFramebuffer(Ae, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(le), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Me.clearColor, Me._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Ae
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
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.Dw().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ee = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ee?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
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
            let Qe;
            if (ee = ee || this.TQe, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Qe = this._parentContainer.postProcesses.indexOf(this), Qe > -1 && this._parentContainer.postProcesses.splice(Qe, 1), this._parentContainer = null), Qe = this._engine.postProcesses.indexOf(this), -1 !== Qe && this._engine.postProcesses.splice(Qe, 1), this.sE.notifyObservers(), ee) {
              if (ee.detachPostProcess(this), Qe = ee._postProcesses.indexOf(this), 0 === Qe && ee._postProcesses.length > 0) {
                const ee = this.TQe._getFirstPostProcess();
                ee && ee.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ee = re.c.Serialize(this),
              Qe = this.getCamera() || this._scene && this._scene.activeCamera;
            return ee.customType = "BABYLON." + this.getClassName(), ee.cameraId = Qe ? Qe.id : null, ee.reusable = this._reusable, ee.textureType = this._textureType, ee.fragmentUrl = this._fragmentUrl, ee.parameters = this._parameters, ee.samplers = this._samplers, ee.uniformBuffers = this._uniformBuffers, ee.options = this._options, ee.defines = this._postProcessDefines, ee.textureFormat = this._textureFormat, ee.vertexUrl = this._vertexUrl, ee.indexParameters = this._indexParameters, ee
          }
          clone() {
            const Qe = this.serialize();
            Qe._engine = this._engine, Qe.cameraId = null;
            const je = ee.Parse(Qe, this._scene, "");
            return je ? (je.onActivateObservable = this.onActivateObservable.clone(), je.onSizeChangedObservable = this.onSizeChangedObservable.clone(), je.onApplyObservable = this.onApplyObservable.clone(), je.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), je.onAfterRenderObservable = this.onAfterRenderObservable.clone(), je._prePassEffectConfiguration = this._prePassEffectConfiguration, je) : null
          }
          static Parse(ee, Qe, je) {
            const le = (0, oe.c)(ee.customType);
            if (!le || !le._Parse) return null;
            const Me = Qe ? Qe.getCameraById(ee.cameraId) : null;
            return le._Parse(ee, Me, Qe, je)
          }
          static _Parse(Qe, je, le, Me) {
            return re.c.Parse((() => new ee(Qe.name, Qe.fragmentUrl, Qe.parameters, Qe.samplers, Qe.options, je, Qe.renderTargetSamplingMode, Qe._engine, Qe.reusable, Qe.defines, Qe.textureType, Qe.vertexUrl, Qe.indexParameters, !1, Qe.textureFormat)), Qe, le, Me)
          }
        }, (() => {
          const je = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qe = [(0, Ye.J)()], ne = [(0, Ye.J)()], Ke = [(0, Ye.J)()], we = [(0, Ye.J)()], fe = [(0, Ye.J)()], Pe = [(0, Ye.o)()], me = [(0, Ye.J)()], pe = [(0, Ye.J)()], ce = [(0, Ye.J)()], ve = [(0, Ye.J)()], Se = [(0, Ye.J)()], he = [(0, Ye.J)()], Ge = [(0, Ye.J)()], Fe = [(0, Ye.J)()], ge = [(0, Ye.J)("samples")], te = [(0, Ye.J)()], (0, le.h)(ee, null, ne, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ee => "name" in ee,
              get: ee => ee.name
            },
            metadata: je
          }, null, Be), (0, le.h)(ee, null, ce, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "alphaMode" in ee,
              get: ee => ee.alphaMode
            },
            metadata: je
          }, null, Be), (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ee => "uniqueId" in ee,
              get: ee => ee.uniqueId,
              set: (ee, Qe) => {
                ee.uniqueId = Qe
              }
            },
            metadata: je
          }, ze, Le), (0, le.h)(null, null, Ke, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ee => "width" in ee,
              get: ee => ee.width,
              set: (ee, Qe) => {
                ee.width = Qe
              }
            },
            metadata: je
          }, Te, Ue), (0, le.h)(null, null, we, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ee => "height" in ee,
              get: ee => ee.height,
              set: (ee, Qe) => {
                ee.height = Qe
              }
            },
            metadata: je
          }, qe, Je), (0, le.h)(null, null, fe, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "renderTargetSamplingMode" in ee,
              get: ee => ee.renderTargetSamplingMode,
              set: (ee, Qe) => {
                ee.renderTargetSamplingMode = Qe
              }
            },
            metadata: je
          }, We, Ce), (0, le.h)(null, null, Pe, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "clearColor" in ee,
              get: ee => ee.clearColor,
              set: (ee, Qe) => {
                ee.clearColor = Qe
              }
            },
            metadata: je
          }, ye, Ie), (0, le.h)(null, null, me, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ee => "autoClear" in ee,
              get: ee => ee.autoClear,
              set: (ee, Qe) => {
                ee.autoClear = Qe
              }
            },
            metadata: je
          }, He, se), (0, le.h)(null, null, pe, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "forceAutoClearInAlphaMode" in ee,
              get: ee => ee.forceAutoClearInAlphaMode,
              set: (ee, Qe) => {
                ee.forceAutoClearInAlphaMode = Qe
              }
            },
            metadata: je
          }, be, de), (0, le.h)(null, null, ve, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ee => "alphaConstants" in ee,
              get: ee => ee.alphaConstants,
              set: (ee, Qe) => {
                ee.alphaConstants = Qe
              }
            },
            metadata: je
          }, ke, Oe), (0, le.h)(null, null, Se, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "enablePixelPerfectMode" in ee,
              get: ee => ee.enablePixelPerfectMode,
              set: (ee, Qe) => {
                ee.enablePixelPerfectMode = Qe
              }
            },
            metadata: je
          }, Xe, xe), (0, le.h)(null, null, he, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ee => "forceFullscreenViewport" in ee,
              get: ee => ee.forceFullscreenViewport,
              set: (ee, Qe) => {
                ee.forceFullscreenViewport = Qe
              }
            },
            metadata: je
          }, Ee, Ve), (0, le.h)(null, null, Ge, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "scaleMode" in ee,
              get: ee => ee.scaleMode,
              set: (ee, Qe) => {
                ee.scaleMode = Qe
              }
            },
            metadata: je
          }, ue, Ze), (0, le.h)(null, null, Fe, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ee => "alwaysForcePOT" in ee,
              get: ee => ee.alwaysForcePOT,
              set: (ee, Qe) => {
                ee.alwaysForcePOT = Qe
              }
            },
            metadata: je
          }, De, eQ), (0, le.h)(null, null, ge, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ee => "_samples" in ee,
              get: ee => ee._samples,
              set: (ee, Qe) => {
                ee._samples = Qe
              }
            },
            metadata: je
          }, QQ, jQ), (0, le.h)(null, null, te, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ee => "adaptScaleToCurrentViewport" in ee,
              get: ee => ee.adaptScaleToCurrentViewport,
              set: (ee, Qe) => {
                ee.adaptScaleToCurrentViewport = Qe
              }
            },
            metadata: je
          }, lQ, MQ), je && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: je
          })
        })(), ee
      })(),
      fe = !1;

    function Ne() {
      fe || (fe = !0, Ke.c.prototype.setTextureFromPostProcess = function(ee, Qe, je) {
        let le = null;
        Qe && (Qe._forcedOutputTexture ? le = Qe._forcedOutputTexture : Qe._textures.data[Qe._currentRenderTextureInd] && (le = Qe._textures.data[Qe._currentRenderTextureInd])), this._bindTexture(ee, le?.texture ?? null, je)
      }, Ke.c.prototype.setTextureFromPostProcessOutput = function(ee, Qe, je) {
        this._bindTexture(ee, Qe?._outputTexture?.texture ?? null, je)
      }, ne.c.prototype.setTextureFromPostProcess = function(ee, Qe) {
        this._engine.setTextureFromPostProcess(this._samplers[ee], Qe, ee)
      }, ne.c.prototype.setTextureFromPostProcessOutput = function(ee, Qe) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ee], Qe, ee)
      }, (0, oe.e)("BABYLON.PostProcess", we))
    }
  },
  57634: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      e: () => ae
    });
    var le = je(57611),
      Me = je(40933);
    class ae extends le.f {
      _gatherImports(ee, Qe) {
        ee ? (this._webGPUReady = !0, Qe.push(Promise.all([je.e(733).then((() => je(68370)))]))) : Qe.push(Promise.all([je.e(734).then((() => je(68373)))])), super._gatherImports(ee, Qe)
      }
      constructor(ee) {
        let Qe = arguments.length > 2 ? arguments[2] : void 0;
        const je = {
          name: ee,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Me.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: ae.FragmentUrl,
          ...Qe
        };
        je.engine || (je.engine = Me.b.LastCreatedEngine), super(je)
      }
    }
    ae.FragmentUrl = "pass";
    class Re extends le.f {
      _gatherImports(ee, Qe) {
        ee ? (this._webGPUReady = !0, Qe.push(Promise.all([je.e(735).then((() => je(68381)))]))) : Qe.push(Promise.all([je.e(736).then((() => je(68385)))])), super._gatherImports(ee, Qe)
      }
      constructor(ee) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ee,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Me.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Re.FragmentUrl,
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
    Re.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);