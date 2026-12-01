export const id = 645;
export const ids = [645];
export const modules = {
  55076: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Zr
    });
    var pr = tr(39312),
      sr = tr(39282),
      Kr = tr(43254),
      Cr = tr(42913),
      br = tr(42704),
      kr = tr(41029),
      Sr = tr(42901),
      Rr = tr(42925),
      Nr = tr(39296),
      yr = tr(42678),
      qr = tr(42879),
      Br = tr(42961);
    class ar {
      get renderList() {
        return this._renderList
      }
      set renderList(rr) {
        this._renderList !== rr && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), rr && (this._unObserveRenderList = (0, Nr.i)(rr, this._renderListHasChanged)), this._renderList = rr)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(rr) {
        rr !== this._disableImageProcessing && (this._disableImageProcessing = rr, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(rr) {
        this._disableDepthPrePass = rr, this._renderingManager.disableDepthPrePass = rr
      }
      get name() {
        return this._name
      }
      set name(rr) {
        if (this._name !== rr) {
          if (this._name = rr, this._sceneUBOs)
            for (let rr = 0; rr < this._sceneUBOs.length; ++rr) this._sceneUBOs[rr].name = `Scene ubo #${rr} for ${this.name}`;
          if (this._scene)
            for (let rr = 0; rr < this._renderPassIds.length; ++rr) {
              const Lr = this._renderPassIds[rr];
              this._engine._renderPassNames[Lr] = `${this._name}#${rr}`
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
      setMaterialForRendering(rr, Lr) {
        let tr;
        tr = Array.isArray(rr) ? rr : [rr];
        for (let pr = 0; pr < tr.length; ++pr)
          for (let rr = 0; rr < this.options.numPasses; ++rr) {
            let sr = tr[pr];
            tr[pr].bM && (sr = tr[pr].fSr), sr.setMaterialForRenderPass(this._renderPassIds[rr], void 0 !== Lr ? Array.isArray(Lr) ? Lr[rr] : Lr : void 0)
          }
      }
      _freezeActiveMeshes(rr) {
        this._freezeActiveMeshesCancel = (0, yr.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, rr)
            for (let rr = 0; rr < this._activeMeshes.length; rr++) this._activeMeshes.data[rr]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((rr, Lr) => {
          this._freezeActiveMeshesCancel = null, Lr ? (kr.b.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), rr && kr.b.Error(rr)) : (kr.b.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), rr && (kr.b.Error(rr), rr.stack && kr.b.Error(rr.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let rr = 0; rr < this._activeMeshes.length; rr++) this._activeMeshes.data[rr]._unFreeze();
        this._isFrozen = !1
      }
      constructor(rr, Lr, tr) {
        this._unObserveRenderList = null, this._renderListHasChanged = (rr, Lr) => {
          const tr = this._renderList ? this._renderList.length : 0;
          if (0 === Lr && tr > 0 || 0 === tr)
            for (const pr of this._scene.meshes) pr._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new pr.c, this.onAfterRenderObservable = new pr.c, this.onBeforeRenderingManagerRenderObservable = new pr.c, this.onAfterRenderingManagerRenderObservable = new pr.c, this.onInitRenderingObservable = new pr.c, this.onFinishRenderingObservable = new pr.c, this.onFastPathRenderObservable = new pr.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new qr.f(256), this._activeBoundingBoxes = new qr.f(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = rr, this._scene = Lr, this._engine = this._scene.zB(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...tr
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Rr.b(Lr), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const rr of this._scene.lights) rr.getTypeID() === Br.c.LIGHTTYPEID_CLUSTERED_CONTAINER && rr.isSupported && rr._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let rr = 0; rr < this.options.numPasses; ++rr) this._engine.releaseRenderPassId(this._renderPassIds[rr]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let rr = 0; rr < this.options.numPasses; ++rr) this._renderPassIds[rr] = this._engine.createRenderPassId(`${this.name}#${rr}`)
      }
      _createSceneUBO(rr, Lr) {
        const tr = this._scene.zB(),
          pr = new Sr.e(tr, void 0, Lr, rr, void 0, !1);
        return pr.addUniform("viewProjection", 16), Lr && pr.addUniform("viewProjectionR", 16), pr.addUniform("view", 16), pr.addUniform("projection", 16), pr.addUniform("vEyePosition", 4), pr.addUniform("inverseProjection", 16), pr
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const rr = this._engine._currentRenderTarget,
          Lr = !(!rr || !rr.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const rr = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${rr} for ${this.name}`, Lr)), this._sceneUBOIsMultiview.push(Lr)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Lr && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Lr), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Lr);
        const tr = this._sceneUBOs[this._currentSceneUBOIndex++];
        return tr.unbindEffect(), tr
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(rr) {
        this._refreshRate = rr, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(rr, Lr) {
        this.prepareRenderList(), this.initRender(rr, Lr);
        const tr = this._checkReadiness();
        return this.finishRender(), tr
      }
      prepareRenderList() {
        const rr = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Lr = 0; Lr < this._waitingRenderList.length; Lr++) {
              const tr = this._waitingRenderList[Lr],
                pr = rr.getMeshById(tr);
              pr && this.renderList.push(pr)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const rr = this._scene.meshes;
          for (let Lr = 0; Lr < rr.length; Lr++) {
            const tr = rr[Lr];
            this.renderListPredicate(tr) && this.renderList.push(tr)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(rr, Lr) {
        const tr = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), tr && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(tr.getViewMatrix(), tr.getProjectionMatrix(!0)), this._scene._activeCamera = tr, this._engine.setViewport(tr.rigParent ? tr.rigParent.viewport : tr.viewport, rr, Lr)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const rr = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (rr.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), rr._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== rr.activeCamera && rr.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), rr.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[rr], this.onBeforeRenderObservable.notifyObservers(rr);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(rr);
        else {
          const Lr = this._prepareRenderingManager(rr),
            tr = this._scene.getOutlineRenderer?.(),
            pr = tr?.enabled;
          tr && (tr.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(rr), this._renderingManager.render(this.customRenderFunction, Lr, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(rr), tr && (tr.enabled = pr)
        }
        Lr || this.onAfterRenderObservable.notifyObservers(rr), this._engine.currentRenderPassId = tr
      }
      _checkReadiness() {
        const rr = this._scene,
          Lr = this._engine.currentRenderPassId;
        let tr = !0;
        rr.getViewMatrix() || rr.updateTransformMatrix();
        const pr = this.options.numPasses;
        for (let sr = 0; sr < pr && tr; sr++) {
          const Lr = this.renderList ? this.renderList : rr.frameGraph ? rr.meshes : rr.getActiveMeshes().data,
            Kr = this.renderList || rr.frameGraph ? Lr.length : rr.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[sr], this.onBeforeRenderObservable.notifyObservers(sr);
          let Cr = null,
            br = Kr;
          this.getCustomRenderList && (Cr = this.getCustomRenderList(sr, Lr, Kr), Cr && (br = Cr.length)), Cr || (Cr = Lr), this.options.doNotChangeAspectRatio || rr.updateTransformMatrix(!0);
          for (let rr = 0; rr < br && tr; ++rr) {
            const Lr = Cr[rr];
            if (!Lr.isEnabled() || Lr.isBlocked || !Lr.isVisible || !Lr.hY) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Lr, this.refreshRate, !0)) {
                tr = !1;
                continue
              }
            } else if (!Lr.isReady(!0)) {
              tr = !1;
              continue
            }
            let pr = Lr._edgesRenderer,
              sr = Lr.hasThinInstances;
            if (Lr.bM) {
              const rr = Lr.fSr;
              rr.edgesShareWithInstances && rr._edgesRenderer?.isEnabled && (pr = rr._edgesRenderer, sr = !0)
            } else Lr.lSr && Lr.edgesShareWithInstances && (sr = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && pr?.isEnabled && (pr.isReady(sr) || (tr = !1))
          }
          if (this.renderParticles && rr.particlesEnabled) {
            const Lr = this.particleSystemList || rr.mY;
            for (const rr of Lr) rr.isReady() || (tr = !1)
          }
          if (this.renderSprites && rr.spritesEnabled) {
            const Lr = this.spriteManagerList || rr.spriteManagers;
            if (Lr)
              for (const pr of Lr) rr.activeCamera && 0 === (pr.layerMask & rr.activeCamera.layerMask) || pr.isReady && !pr.isReady() && (tr = !1)
          }
          this.onAfterRenderObservable.notifyObservers(sr), pr > 1 && (rr.incrementRenderId(), rr.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Lr, tr
      }
      _prepareRenderingManager() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = this._scene;
        let pr, sr, Kr = null;
        const Cr = this.renderList ? this.renderList : tr.frameGraph ? tr.meshes : tr.getActiveMeshes().data,
          br = this.renderList || tr.frameGraph ? Cr.length : tr.getActiveMeshes().length;
        if (this.getCustomRenderList && (Kr = this.getCustomRenderList(rr, Cr, br)), Kr) pr = Kr.length, sr = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Lr && !this._engine.isWebGPU) return Cr;
          this._defaultRenderListPrepared = !0, Kr = Cr, pr = br, sr = !this.renderList || this.forceLayerMaskCheck
        }
        const kr = tr.activeCamera,
          Sr = this.cameraForLOD ?? kr,
          Rr = tr.getBoundingBoxRenderer?.();
        if (tr._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Rr) {
            Rr.reset();
            for (let rr = 0; rr < this._activeBoundingBoxes.length; rr++) {
              const Lr = this._activeBoundingBoxes.data[rr];
              Rr.renderList.push(Lr)
            }
          }
          return Kr
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Rr && Rr.reset(), this.renderMeshes) {
          const rr = tr.getRenderId(),
            Lr = tr.getFrameId();
          for (let Cr = 0; Cr < pr; Cr++) {
            const pr = Kr[Cr];
            if (pr && !pr.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(pr, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!pr.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Kr, Cr;
              if (Sr) {
                const rr = pr._internalAbstractMeshDataInfo._currentLOD.get(Sr);
                rr && rr[1] === Lr ? Kr = rr[0] : (Kr = tr.customLODSelector ? tr.customLODSelector(pr, Sr) : pr.getLOD(Sr), rr ? (rr[0] = Kr, rr[1] = Lr) : pr._internalAbstractMeshDataInfo._currentLOD.set(Sr, [Kr, Lr]))
              } else Kr = pr;
              if (!Kr) continue;
              if (Kr !== pr && 0 !== Kr.billboardMode && Kr.computeWorldMatrix(), Kr._preActivateForIntermediateRendering(rr), Cr = !(!sr || !kr) && 0 === (pr.layerMask & kr.layerMask), pr.isEnabled() && pr.isVisible && pr.hY && !Cr) {
                if (this._activeMeshes.push(pr), Kr._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Kr !== pr && Kr._activate(rr, !0), this.enableBoundingBoxRendering && Rr && Rr._preActiveMesh(pr), pr._activate(rr, !0) && pr.hY.length) {
                  pr.bM ? pr._internalAbstractMeshDataInfo._actAsRegularMesh && (Kr = pr) : Kr._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Kr._internalAbstractMeshDataInfo._isActiveIntermediate = !0, tr._prepareSkeleton(Kr);
                  for (let rr = 0; rr < Kr.hY.length; rr++) {
                    const Lr = Kr.hY[rr];
                    this.enableBoundingBoxRendering && Rr && Rr._evaluateSubMesh(pr, Lr), this._renderingManager.dispatch(Lr, Kr)
                  }
                }
                pr._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Rr && Lr)
          for (let Nr = 0; Nr < Rr.renderList.length; Nr++) {
            const rr = Rr.renderList.data[Nr];
            this._activeBoundingBoxes.push(rr)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const rr = this.particleSystemList || tr.mY;
          for (let Lr = 0; Lr < rr.length; Lr++) {
            const tr = rr[Lr],
              pr = tr.emitter;
            tr.isStarted() && pr && (!pr.position || pr.isEnabled()) && this._renderingManager.dispatchParticles(tr)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Kr
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(rr, Lr, tr, pr)
      }
      setRenderingAutoClearDepthStencil(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(rr, Lr, tr, pr), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const rr = new ar(this.name, this._scene, this.options);
        return this.renderList && (rr.renderList = this.renderList.slice(0)), rr
      }
      dispose() {
        const rr = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Lr = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let tr = 0; tr < Lr; tr++) {
          const Lr = rr[tr];
          Lr && void 0 !== Lr.getMaterialForRenderPass(this.renderPassId) && Lr.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const tr of this._sceneUBOs) tr.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === ar.REFRESHRATE_RENDER_ONCE && (this.refreshRate = ar.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    ar.REFRESHRATE_RENDER_ONCE = 0, ar.REFRESHRATE_RENDER_ONEVERYFRAME = 1, ar.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var er = tr(42666);
    class Zr extends Kr.f {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(rr) {
        this._objectRenderer.renderListPredicate = rr
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(rr) {
        this._objectRenderer.renderList = rr
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(rr) {
        this._objectRenderer.particleSystemList = rr
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(rr) {
        this._objectRenderer.getCustomRenderList = rr
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(rr) {
        this._objectRenderer.renderParticles = rr
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(rr) {
        this._objectRenderer.renderSprites = rr
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(rr) {
        this._objectRenderer.enableBoundingBoxRendering = rr
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(rr) {
        this._objectRenderer.enableOutlineRendering = rr
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(rr) {
        this._objectRenderer.forceLayerMaskCheck = rr
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(rr) {
        this._objectRenderer.activeCamera = rr
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(rr) {
        this._objectRenderer.cameraForLOD = rr
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(rr) {
        this._objectRenderer.disableImageProcessing = rr
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(rr) {
        this._objectRenderer.customIsReadyFunction = rr
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(rr) {
        this._objectRenderer.customRenderFunction = rr
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(rr) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(rr)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(rr) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(rr)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(rr) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(rr)
      }
      set onClear(rr) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(rr)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(rr) {
        this._objectRenderer._waitingRenderList = rr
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
      setMaterialForRendering(rr, Lr) {
        this._objectRenderer.setMaterialForRendering(rr, Lr)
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
      set boundingBoxSize(rr) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(rr)) return;
        this._boundingBoxSize = rr;
        const Lr = this.rM();
        Lr && Lr.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(rr, Lr, tr) {
        let Cr, br, Sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Rr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Nr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          yr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          qr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Kr.f.TRILINEAR_SAMPLINGMODE,
          Br = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          er = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Zr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          vr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          wr = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          xr = arguments.length > 13 ? arguments[13] : void 0,
          jr = arguments.length > 14 ? arguments[14] : void 0,
          gr = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          cr = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          lr = !0,
          fr = !1;
        if ("object" === typeof Sr) {
          const rr = Sr;
          Sr = !!rr.generateMipMaps, Rr = rr.doNotChangeAspectRatio ?? !0, Nr = rr.type ?? 0, yr = !!rr.isCube, qr = rr.samplingMode ?? Kr.f.TRILINEAR_SAMPLINGMODE, Br = rr.generateDepthBuffer ?? !0, er = !!rr.generateStencilBuffer, Zr = !!rr.isMulti, vr = rr.format ?? 5, wr = !!rr.delayAllocation, xr = rr.samples, jr = rr.creationFlags, gr = !!rr.noColorAttachment, cr = !!rr.useSRGBBuffer, Cr = rr.colorAttachment, lr = rr.gammaSpace ?? lr, br = rr.existingObjectRenderer, fr = !!rr.enableClusteredLights
        }
        if (super(null, tr, !Sr, void 0, qr, void 0, void 0, void 0, void 0, vr), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new pr.c, this.onAfterUnbindObservable = new pr.c, this.onClearObservable = new pr.c, this.onResizeObservable = new pr.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = sr.r.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(tr = this.rM())) return;
        const ur = this.rM().zB();
        this._gammaSpace = lr, this._coordinatesMode = Kr.f.PROJECTION_MODE, this.name = rr, this.isRenderTarget = !0, this._initialSizeParameter = Lr, this._dontDisposeObjectRenderer = !!br, this._processSizeParameter(Lr), this._objectRenderer = br ?? new ar(rr, tr, {
          numPasses: yr ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Rr,
          enableClusteredLights: fr
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const rr = this._scene;
          if (!this._disableEngineStages)
            for (const Lr of rr._beforeRenderTargetClearStage) Lr.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ur) : this.skipInitialClear || ur.clear(this.clearColor ?? rr.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || rr.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Lr of rr._beforeRenderTargetDrawStage) Lr.action(this, this._currentFaceIndex, this._currentLayer);
          ur._debugPushGroup && ur._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (ur._debugPopGroup && ur._debugPopGroup(), !this._disableEngineStages)
            for (const Lr of this._scene._afterRenderTargetDrawStage) Lr.action(this, this._currentFaceIndex, this._currentLayer);
          const rr = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Lr of this._scene._afterRenderTargetPostProcessStage) Lr.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = rr), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), ur) : kr.b.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ur) : this.skipInitialClear || ur.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = ur.onResizeObservable.add((() => {})), this._generateMipMaps = !!Sr, this._doNotChangeAspectRatio = Rr, Zr || (this._renderTargetOptions = {
          generateMipMaps: Sr,
          type: Nr,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Br,
          generateStencilBuffer: er,
          samples: xr,
          creationFlags: jr,
          noColorAttachment: gr,
          useSRGBBuffer: cr,
          colorAttachment: Cr,
          label: this.name
        }, this.samplingMode === Kr.f.NEAREST_SAMPLINGMODE && (this.wrapU = Kr.f.CLAMP_ADDRESSMODE, this.wrapV = Kr.f.CLAMP_ADDRESSMODE), wr || (yr ? (this._renderTarget = tr.zB().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Kr.f.INVCUBIC_MODE, this._textureMatrix = sr.c.Identity()) : this._renderTarget = tr.zB().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== xr && (this.samples = xr)))
      }
      createDepthStencilTexture() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Kr = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(rr, Lr, tr, pr, sr, Kr)
      }
      _processSizeParameter(rr) {
        if (rr.ratio) {
          this._sizeRatio = rr.ratio;
          const Lr = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Lr.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Lr.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = rr
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(rr) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(rr))
      }
      addPostProcess(rr) {
        if (!this._postProcessManager) {
          const rr = this.rM();
          if (!rr) return;
          this._postProcessManager = new Cr.c(rr), this._postProcesses = new Array
        }
        this._postProcesses.push(rr), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (rr)
            for (const rr of this._postProcesses) rr.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(rr) {
        if (!this._postProcesses) return;
        const Lr = this._postProcesses.indexOf(rr); - 1 !== Lr && (this._postProcesses.splice(Lr, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(rr) {
        this._objectRenderer.refreshRate = rr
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
        const rr = this._size.layers;
        if (rr) return rr;
        const Lr = this._size.depth;
        return Lr || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(rr) {
        const Lr = Math.max(1, this.getRenderSize() * rr);
        this.resize(Lr)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(rr) {
        const Lr = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const tr = this.rM();
        tr && (this._processSizeParameter(rr), this._renderTarget = Lr ? tr.zB().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : tr.zB().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(rr, Lr)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => tr(55090))).then((rr => this._dumpTools = rr))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const rr = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), rr
      }
      _render() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = this.rM();
        if (!tr) return;
        void 0 !== this.useCameraPostProcesses && (rr = this.useCameraPostProcesses);
        const pr = tr.zB();
        if (pr._debugPushGroup && pr._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let sr = 0; sr < 6; sr++) this._renderToTarget(sr, rr, Lr), tr.incrementRenderId(), tr.resetCachedMaterial();
          else this._renderToTarget(0, rr, Lr);
        else
          for (let sr = 0; sr < this.getRenderLayers(); sr++) this._renderToTarget(0, rr, Lr, sr), tr.incrementRenderId(), tr.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), pr._debugPopGroup && pr._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(rr, Lr) {
        const tr = rr * Lr,
          pr = (0, br.m)(tr + 16384 / (128 + tr));
        return Math.min((0, br.c)(rr), pr)
      }
      _bindFrameBuffer() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const tr = this.rM();
        if (!tr) return;
        const pr = tr.zB();
        this._renderTarget && pr.bindFramebuffer(this._renderTarget, this.isCube ? rr : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Lr)
      }
      _unbindFrameBuffer(rr, Lr) {
        this._renderTarget && rr.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Lr)
        }))
      }
      _prepareFrame(rr, Lr, tr, pr) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Lr, tr) : pr && rr.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Lr, tr)
      }
      _renderToTarget(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sr = this.rM();
        if (!sr) return;
        const Kr = sr.zB();
        this._currentFaceIndex = rr, this._currentLayer = pr, this._currentUseCameraPostProcess = Lr, this._currentDumpForDebug = tr, this._prepareFrame(sr, rr, pr, Lr), this._objectRenderer.render(rr + pr, !0), this._unbindFrameBuffer(Kr, rr), this._texture && this.isCube && 5 === rr && Kr.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(rr, Lr, tr, pr)
      }
      setRenderingAutoClearDepthStencil(rr, Lr) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(rr, Lr)
      }
      clone() {
        const rr = this.getSize(),
          Lr = new Zr(this.name, rr, this.rM(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Lr.hasAlpha = this.hasAlpha, Lr.level = this.level, Lr.coordinatesMode = this.coordinatesMode, this.renderList && (Lr.renderList = this.renderList.slice(0)), Lr
      }
      serialize() {
        if (!this.name) return null;
        const rr = super.serialize();
        if (rr.renderTargetSize = this.getRenderSize(), rr.renderList = [], this.renderList)
          for (let Lr = 0; Lr < this.renderList.length; Lr++) rr.renderList.push(this.renderList[Lr].id);
        return rr
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.rM().zB().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const rr = this.rM();
        if (!rr) return;
        let Lr = rr.customRenderTargets.indexOf(this);
        Lr >= 0 && rr.customRenderTargets.splice(Lr, 1);
        for (const tr of rr.cameras) Lr = tr.customRenderTargets.indexOf(this), Lr >= 0 && tr.customRenderTargets.splice(Lr, 1);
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
    Zr.REFRESHRATE_RENDER_ONCE = ar.REFRESHRATE_RENDER_ONCE, Zr.REFRESHRATE_RENDER_ONEVERYFRAME = ar.REFRESHRATE_RENDER_ONEVERYFRAME, Zr.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = ar.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Zr.prototype, "noPrePassRenderer") || Object.defineProperty(Zr.prototype, "noPrePassRenderer", (0, er.e)("RenderTargetTexture", "noPrePassRenderer"))
  },
  55062: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr,
      g: () => Rr
    });
    var pr = tr(42911),
      sr = tr(40320),
      Kr = tr(39312),
      Cr = tr(42631),
      br = tr(43106);
    const kr = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Sr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kr;
        this._fullscreenViewport = new sr.b(0, 0, 1, 1);
        const tr = Lr.positions ?? kr.positions,
          Kr = Lr.indices ?? kr.indices;
        this.engine = rr, this._vertexBuffers = {
          [pr.m.PositionKind]: new pr.m(rr, tr, pr.m.PositionKind, !1, !1, 2)
        }, this._indexBuffer = rr.createIndexBuffer(Kr), this._indexBufferLength = Kr.length, this._onContextRestoredObserver = rr.VB.add((() => {
          this._indexBuffer = rr.createIndexBuffer(Kr);
          for (const rr in this._vertexBuffers) {
            this._vertexBuffers[rr]._rebuild()
          }
        }))
      }
      setViewport() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(rr)
      }
      bindBuffers(rr) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, rr)
      }
      applyEffectWrapper(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Lr, this.engine.stencilState.stencilTest = tr, this.engine.enableEffect(rr.drawWrapper), this.bindBuffers(rr.effect), rr.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(rr) {
        return void 0 !== rr.renderTarget
      }
      render(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!rr.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const tr = null === Lr ? null : this._isRenderTargetTexture(Lr) ? Lr.renderTarget : Lr;
        tr && this.engine.bindFramebuffer(tr), this.applyEffectWrapper(rr), this.draw(), tr && this.engine.unBindFramebuffer(tr), this.restoreStates()
      }
      dispose() {
        const rr = this._vertexBuffers[pr.m.PositionKind];
        rr && (rr.dispose(), delete this._vertexBuffers[pr.m.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.VB.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Rr {
      static RegisterShaderCodeProcessing(rr, Lr) {
        Lr ? Rr._CustomShaderCodeProcessing[rr ?? ""] = Lr : delete Rr._CustomShaderCodeProcessing[rr ?? ""]
      }
      static _GetShaderCodeProcessing(rr) {
        return Rr._CustomShaderCodeProcessing[rr] ?? Rr._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(rr) {
        this.options.name = rr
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
      set effect(rr) {
        this._drawWrapper.effect = rr
      }
      constructor(rr) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new Kr.c(void 0, !0), this.onApplyObservable = new Kr.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...rr,
          name: rr.name || "effectWrapper",
          engine: rr.engine,
          uniforms: rr.uniforms || rr.uniformNames || [],
          uniformNames: void 0,
          samplers: rr.samplers || rr.samplerNames || [],
          samplerNames: void 0,
          attributeNames: rr.attributeNames || ["position"],
          uniformBuffers: rr.uniformBuffers || [],
          defines: rr.defines || "",
          useShaderStore: rr.useShaderStore || !1,
          vertexUrl: rr.vertexUrl || rr.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: rr.fragmentShader || "pass",
          indexParameters: rr.indexParameters,
          blockCompilation: rr.blockCompilation || !1,
          shaderLanguage: rr.shaderLanguage || 0,
          onCompiled: rr.onCompiled || void 0,
          extraInitializations: rr.extraInitializations || void 0,
          extraInitializationsAsync: rr.extraInitializationsAsync || void 0,
          useAsPostProcess: rr.useAsPostProcess ?? !1,
          allowEmptySourceTexture: rr.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), rr.vertexUrl || rr.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.VB.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new br.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Lr = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Lr, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pr = arguments.length > 2 ? arguments[2] : void 0,
          sr = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, sr && this._importPromises.push(...sr);
        const Kr = this.options.engine.isWebGPU && !Rr.ForceGLSL;
        this._gatherImports(Kr, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Kr && this._webGPUReady ? tr.e(697).then((() => tr(65627))) : tr.e(687).then((() => tr(65512)))), void 0 !== pr && pr(Kr, this._importPromises), Kr && this._webGPUReady && (this.options.shaderLanguage = 1), rr || this.updateEffect(Lr)
      }
      updateEffect() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pr = arguments.length > 3 ? arguments[3] : void 0,
          sr = arguments.length > 4 ? arguments[4] : void 0,
          Kr = arguments.length > 5 ? arguments[5] : void 0,
          br = arguments.length > 6 ? arguments[6] : void 0,
          kr = arguments.length > 7 ? arguments[7] : void 0;
        const Sr = Rr._GetShaderCodeProcessing(this.name);
        if (Sr?.defineCustomBindings) {
          const pr = Lr?.slice() ?? [];
          pr.push(...this.options.uniforms);
          const sr = tr?.slice() ?? [];
          sr.push(...this.options.samplers), rr = Sr.defineCustomBindings(this.name, rr, pr, sr), Lr = pr, tr = sr
        }
        this.options.defines = rr || "";
        const Nr = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let yr;
        yr = this.options.extraInitializationsAsync ? async () => {
          await (Nr?.()), await this.options.extraInitializationsAsync()
        }: Nr, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: br ?? this._shaderPath.vertex,
          fragment: kr ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Lr || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: tr || this.options.samplers,
          defines: null !== rr ? rr : "",
          fallbacks: null,
          onCompiled: sr ?? this.options.onCompiled,
          onError: Kr ?? null,
          indexParameters: pr || this.options.indexParameters,
          processCodeAfterIncludes: Sr?.processCodeAfterIncludes ? (rr, Lr) => Sr.processCodeAfterIncludes(this.name, rr, Lr) : null,
          processFinalCode: Sr?.processFinalCode ? (rr, Lr) => Sr.processFinalCode(this.name, rr, Lr) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: yr
        }, this.options.engine) : this._drawWrapper.effect = new Cr.b(this._shaderPath, this.options.attributeNames, Lr || this.options.uniforms, tr || this.options.samplerNames, this.options.engine, rr, void 0, sr || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, yr), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !rr && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Rr._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.zB().VB.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Rr.ForceGLSL = !1, Rr._CustomShaderCodeProcessing = {}
  },
  55090: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      Dispose: () => vr,
      DumpData: () => Zr,
      DumpDataAsync: () => er,
      DumpFramebuffer: () => ar,
      DumpTools: () => wr,
      EncodeImageAsync: () => Br,
      RegisterDumpTools: () => jr
    });
    var pr = tr(42778),
      sr = tr(55062),
      Kr = tr(42866),
      Cr = tr(39319),
      br = tr(39303),
      kr = tr(41029),
      Sr = tr(42826),
      Rr = tr(42784);
    let Nr = null;
    async function yr() {
      return Nr || (Nr = async function() {
        const rr = br.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        rr instanceof OffscreenCanvas && kr.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Lr
        } = await Promise.resolve().then((() => tr(42622)));
        if (!Lr.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const pr = new Lr(rr, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        br.c.Instances.pop(), br.c.OnEnginesDisposedObservable.add((rr => {
          pr && rr !== pr && !pr.fn && 0 === br.c.Instances.length && vr()
        })), pr.getCaps().parallelShaderCompile = void 0;
        const Kr = new sr.c(pr),
          {
            passPixelShader: Cr
          } = await tr.e(705).then((() => tr(65680))),
          Sr = new sr.g({
            engine: pr,
            name: Cr.name,
            fragmentShader: Cr.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: rr,
          dumpEngine: {
            engine: pr,
            renderer: Kr,
            wrapper: Sr
          }
        }
      }()), await Nr
    }
    let qr = (() => {
      var rr;
      let Lr, tr = [];
      return rr = class {
        static async EncodeImageAsync(rr, Lr, tr, pr, sr, Cr) {
          const br = await yr(),
            kr = br.dumpEngine;
          kr.engine.setSize(Lr, tr, !0);
          const Sr = kr.engine.createRawTexture(rr, Lr, tr, 5, !1, !sr, 1);
          return kr.renderer.setViewport(), kr.renderer.applyEffectWrapper(kr.wrapper), kr.wrapper.effect._bindTexture("textureSampler", Sr), kr.renderer.draw(), Sr.dispose(), await new Promise(((rr, Lr) => {
            Kr.j.ToBlob(br.canvas, (tr => {
              tr ? rr(tr) : Lr(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), pr, Cr)
          }))
        }
      }, (() => {
        const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [Rr.j], (0, pr.h)(rr, null, Lr, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: rr => "EncodeImageAsync" in rr,
            get: rr => rr.EncodeImageAsync
          },
          metadata: sr
        }, null, tr), sr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sr
        }), (0, pr.j)(rr, tr)
      })(), rr
    })();
    const Br = qr.EncodeImageAsync;
    async function ar(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Kr = arguments.length > 5 ? arguments[5] : void 0,
        Cr = arguments.length > 6 ? arguments[6] : void 0;
      const br = await tr.readPixels(0, 0, rr, Lr);
      Zr(rr, Lr, new Uint8Array(br.buffer), pr, sr, Kr, !0, void 0, Cr)
    }
    async function er(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sr = arguments.length > 4 ? arguments[4] : void 0,
        br = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Rr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Nr = arguments.length > 7 ? arguments[7] : void 0;
      if (tr instanceof Float32Array) {
        const rr = new Uint8Array(tr.length);
        let Lr = tr.length;
        for (; Lr--;) {
          const pr = tr[Lr];
          rr[Lr] = Math.round(255 * (0, Cr.Clamp)(pr))
        }
        tr = rr
      }
      const yr = await qr.EncodeImageAsync(tr, rr, Lr, pr, br, Nr);
      void 0 !== sr && Kr.j.DownloadBlob(yr, sr), yr.type !== pr && kr.b.Warn(`DumpData: The requested mimeType '${pr}' is not supported. The result has mimeType '${yr.type}' instead.`);
      const Br = await yr.arrayBuffer();
      return Rr ? Br : `data:${pr};base64,${(0,Sr.i)(Br)}`
    }

    function Zr(rr, Lr, tr, pr) {
      let sr = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== sr || pr || (sr = ""), er(rr, Lr, tr, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", sr, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((rr => {
        pr && pr(rr)
      }))
    }

    function vr() {
      Nr && (Nr?.then((rr => {
        rr.canvas instanceof HTMLCanvasElement && rr.canvas.remove(), rr.dumpEngine && (rr.dumpEngine.engine.dispose(), rr.dumpEngine.renderer.dispose(), rr.dumpEngine.wrapper.dispose())
      })), Nr = null)
    }
    const wr = {
      DumpData: Zr,
      DumpDataAsync: er,
      DumpFramebuffer: ar,
      Dispose: vr
    };
    let xr = !1;

    function jr() {
      if (xr) return;
      xr = !0;
      Kr.j.DumpData = Zr, Kr.j.DumpDataAsync = er, Kr.j.DumpFramebuffer = ar
    }
  },
  55072: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => qr,
      i: () => Br,
      l: () => ar
    });
    var pr = tr(43254),
      sr = tr(55076),
      Kr = tr(42778),
      Cr = tr(55057),
      br = tr(42797),
      kr = tr(55083),
      Sr = tr(42784);
    class Rr extends Cr.e {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(rr, Lr) {
        let tr = arguments.length > 4 ? arguments[4] : void 0;
        const pr = {
          size: "number" === typeof Lr ? Lr : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: tr,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...Lr
        };
        super(rr, kr.e.FragmentUrl, {
          effectWrapper: "number" !== typeof Lr && Lr.effectWrapper ? void 0 : new kr.e(rr, tr, pr),
          ...pr
        })
      }
      static _Parse(rr, Lr, tr, pr) {
        return br.e.Parse((() => new Rr(rr.name, rr.options, Lr, rr.renderTargetSamplingMode, rr._engine, rr.reusable)), rr, tr, pr)
      }
    }(() => {
      var rr;
      let Lr, tr = Cr.e,
        pr = [];
      rr = class extends tr {
        get face() {
          return this._effectWrapper.face
        }
        set face(rr) {
          this._effectWrapper.face = rr
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(rr, Lr) {
          let tr = arguments.length > 4 ? arguments[4] : void 0;
          const sr = {
            size: "number" === typeof Lr ? Lr : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: tr,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Lr
          };
          super(rr, kr.e.FragmentUrl, {
            effectWrapper: "number" !== typeof Lr && Lr.effectWrapper ? void 0 : new kr.d(rr, tr, sr),
            ...sr
          }), (0, Kr.j)(this, pr)
        }
        static _Parse(Lr, tr, pr, sr) {
          return br.e.Parse((() => new rr(Lr.name, Lr.options, tr, Lr.renderTargetSamplingMode, Lr._engine, Lr.reusable)), Lr, pr, sr)
        }
      }, (() => {
        const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(tr[Symbol.metadata] ?? null) : void 0;
        Lr = [(0, Sr.T)()], (0, Kr.h)(rr, null, Lr, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: rr => "face" in rr,
            get: rr => rr.face
          },
          metadata: sr
        }, null, pr), sr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sr
        })
      })()
    })();
    var Nr = tr(39319),
      yr = tr(42839);

    function qr(rr, Lr, tr, pr, sr, Kr, br, kr) {
      const Sr = Lr.zB();
      return Lr.isReady = !1, sr = sr ?? Lr.samplingMode, pr = pr ?? Lr.type, Kr = Kr ?? Lr.format, br = br ?? Lr.width, kr = kr ?? Lr.height, -1 === pr && (pr = 0), new Promise((Rr => {
        const Nr = new Cr.e("postprocess", rr, null, null, 1, null, sr, Sr, !1, void 0, pr, void 0, null, !1, Kr);
        Nr.externalTextureSamplerBinding = !0;
        const yr = Sr.createRenderTargetTexture({
          width: br,
          height: kr
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: sr,
          type: pr,
          format: Kr
        });
        Nr.onEffectCreatedObservable.addOnce((rr => {
          rr.executeWhenCompiled((() => {
            Nr.onApply = rr => {
              rr._bindTexture("textureSampler", Lr), rr.setFloat2("scale", 1, 1)
            }, tr.postProcessManager.directRender([Nr], yr, !0), Sr.restoreDefaultFramebuffer(), Sr._releaseTexture(Lr), Nr && Nr.dispose(), yr._swapAndDie(Lr), Lr.type = pr, Lr.format = 5, Lr.isReady = !0, Rr(Lr)
          }))
        }))
      }))
    }
    async function Br(rr, Lr, Kr) {
      let br = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Sr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Rr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(rr) {
        if (rr.isReady()) return;
        if (rr.loadingError) throw new Error(rr.errorObject?.message || `Texture ${rr.name} errored while loading.`);
        const Lr = rr.onLoadObservable;
        if (Lr) return await new Promise((rr => Lr.addOnce((() => rr()))));
        const tr = rr._texture?.onLoadedObservable;
        if (tr) return await new Promise((rr => tr.addOnce((() => rr()))));
        throw new Error(`Cannot determine readiness of texture ${rr.name}.`)
      }(rr);
      const yr = rr.getInternalTexture(),
        qr = rr.is3D || !!yr?.is3D,
        {
          width: Br,
          height: ar
        } = rr.getSize(),
        er = Lr ?? Br,
        Zr = Kr ?? ar;
      if (Sr || qr || function(rr) {
          switch (rr) {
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
        }(rr.textureFormat) || er !== Br || Zr !== ar) {
        if (rr.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${Sr?"RTT":"compression"} is not supported.`);
        return await async function(rr, Lr, Kr, br, kr) {
          let Sr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Rr = rr.rM(),
            Nr = Rr.zB(),
            yr = rr.getInternalTexture(),
            qr = rr.is3D || !!yr?.is3D;
          let Br;
          if (Nr.isWebGPU ? qr ? await tr.e(701).then((() => tr(65661))) : rr.isCube ? await tr.e(702).then((() => tr(65670))) : await tr.e(703).then((() => tr(65673))) : qr ? await tr.e(698).then((() => tr(65645))) : rr.isCube ? await tr.e(699).then((() => tr(65653))) : await tr.e(700).then((() => tr(65656))), qr) Br = new Cr.e("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: pr.f.NEAREST_NEAREST_MIPNEAREST,
            engine: Nr,
            shaderLanguage: Nr.isWebGPU ? 1 : 0
          });
          else if (rr.isCube) {
            const rr = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            Br = new Cr.e("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: pr.f.NEAREST_NEAREST_MIPNEAREST,
              engine: Nr,
              defines: rr[br],
              shaderLanguage: Nr.isWebGPU ? 1 : 0
            })
          } else Br = new Cr.e("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: pr.f.NEAREST_NEAREST_MIPNEAREST,
            engine: Nr,
            shaderLanguage: Nr.isWebGPU ? 1 : 0
          });
          await new Promise((rr => {
            Br.onEffectCreatedObservable.addOnce((Lr => {
              Lr.executeWhenCompiled((() => {
                rr(0)
              }))
            }))
          }));
          const ar = new sr.b("temp", {
            width: Lr,
            height: Kr
          }, Rr, !1);
          Br.onApply = function(Lr) {
            Lr.setTexture("textureSampler", rr), Lr.setFloat("lod", kr), Lr.setInt("gamma", rr.gammaSpace ? 1 : 0), qr && Lr.setFloat("slice", Sr)
          };
          try {
            if (ar.renderTarget && yr) {
              const tr = yr.samplingMode;
              0 !== kr ? rr.updateSamplingMode(pr.f.NEAREST_NEAREST_MIPNEAREST) : rr.updateSamplingMode(pr.f.NEAREST_NEAREST), Rr.postProcessManager.directRender([Br], ar.renderTarget, !0), rr.updateSamplingMode(tr);
              const sr = await Nr.readPixels(0, 0, Lr, Kr),
                Cr = new Uint8Array(sr.buffer, sr.byteOffset, sr.byteLength);
              return Nr.unBindFramebuffer(ar.renderTarget), Cr
            }
            throw Error("Render to texture failed.")
          } finally {
            ar.dispose(), Br.dispose()
          }
        }(rr, er, Zr, br, kr, Rr)
      }
      let vr = await rr.readPixels(br, kr);
      if (!vr) throw new Error(`Failed to read pixels from texture ${rr.name}.`);
      if (vr instanceof Float32Array) {
        const rr = new Uint8Array(vr.length);
        let Lr = vr.length;
        for (; Lr--;) {
          const tr = vr[Lr];
          rr[Lr] = Math.round(255 * (0, Nr.Clamp)(tr))
        }
        vr = rr
      }
      const wr = er * Zr,
        xr = 4 * wr;
      if (vr.length !== xr) {
        const rr = 0 === wr ? 0 : vr.length / wr;
        if (1 === rr || 2 === rr || 3 === rr) {
          const Lr = new Uint8Array(xr);
          for (let tr = 0, pr = 0, sr = 0; tr < wr; tr++, sr += 4) {
            const tr = vr[pr++];
            if (1 === rr) {
              Lr[sr] = tr, Lr[sr + 1] = tr, Lr[sr + 2] = tr, Lr[sr + 3] = 255;
              continue
            }
            const Kr = vr[pr++];
            2 !== rr ? (Lr[sr] = tr, Lr[sr + 1] = Kr, Lr[sr + 2] = vr[pr++], Lr[sr + 3] = 255) : (Lr[sr] = tr, Lr[sr + 1] = Kr, Lr[sr + 2] = 0, Lr[sr + 3] = 255)
          }
          return Lr
        }
      }
      return vr
    }
    const ar = {
      CreateResizedCopy: function(rr, Lr, tr) {
        let Kr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Cr = rr.rM(),
          br = Cr.zB(),
          kr = new sr.b("resized" + rr.name, {
            width: Lr,
            height: tr
          }, Cr, !rr.noMipmap, !0, rr._texture.type, !1, rr.samplingMode, !1);
        kr.wrapU = rr.wrapU, kr.wrapV = rr.wrapV, kr.uOffset = rr.uOffset, kr.vOffset = rr.vOffset, kr.uScale = rr.uScale, kr.vScale = rr.vScale, kr.uAng = rr.uAng, kr.vAng = rr.vAng, kr.wAng = rr.wAng, kr.coordinatesIndex = rr.coordinatesIndex, kr.level = rr.level, kr.anisotropicFilteringLevel = rr.anisotropicFilteringLevel, kr._texture.isReady = !1, rr.wrapU = pr.f.CLAMP_ADDRESSMODE, rr.wrapV = pr.f.CLAMP_ADDRESSMODE;
        const Sr = new Rr("pass", 1, null, Kr ? pr.f.BILINEAR_SAMPLINGMODE : pr.f.NEAREST_SAMPLINGMODE, br, !1, 0);
        return Sr.externalTextureSamplerBinding = !0, Sr.onEffectCreatedObservable.addOnce((Lr => {
          Lr.executeWhenCompiled((() => {
            Sr.onApply = function(Lr) {
              Lr.setTexture("textureSampler", rr)
            };
            const Lr = kr.renderTarget;
            Lr && (Cr.postProcessManager.directRender([Sr], Lr), br.unBindFramebuffer(Lr), kr.disposeFramebufferObjects(), Sr.dispose(), kr.getInternalTexture().isReady = !0)
          }))
        })), kr
      },
      ApplyPostProcess: qr,
      ToHalfFloat: yr.i,
      FromHalfFloat: yr.c,
      GetTextureDataAsync: Br
    }
  },
  55057: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Br
    });
    var pr = tr(42778),
      sr = tr(42879),
      Kr = tr(39312),
      Cr = tr(39282),
      br = tr(42631),
      kr = tr(42784),
      Sr = tr(42797),
      Rr = tr(39332),
      Nr = tr(42680),
      yr = tr(42704),
      qr = tr(55062);
    let Br = (() => {
        var rr;
        let Lr, br, Nr, Br, ar, Zr, vr, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er = [],
          Yr = [],
          Fr = [],
          ir = [],
          nr = [],
          Dr = [],
          Tr = [],
          Jr = [],
          Wr = [],
          Pr = [],
          or = [],
          Or = [],
          Ar = [],
          dr = [],
          Ir = [],
          Xr = [],
          Mr = [],
          hr = [],
          mr = [],
          Gr = [],
          Qr = [],
          Vr = [],
          zr = [],
          Ur = [],
          rL = [],
          LL = [],
          tL = [],
          pL = [],
          sL = [];
        return rr = class {
          static get ForceGLSL() {
            return qr.g.ForceGLSL
          }
          static set ForceGLSL(rr) {
            qr.g.ForceGLSL = rr
          }
          static RegisterShaderCodeProcessing(rr, Lr) {
            qr.g.RegisterShaderCodeProcessing(rr, Lr)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(rr) {
            this._effectWrapper.name = rr
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(rr) {
            this._effectWrapper.alphaMode = rr
          }
          get samples() {
            return this._samples
          }
          set samples(rr) {
            this._samples = Math.min(rr, this._engine.getCaps().maxMSAASamples), this._textures.forEach((rr => {
              rr.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(rr) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), rr && (this._onActivateObserver = this.onActivateObservable.add(rr))
          }
          set onSizeChanged(rr) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(rr)
          }
          set onApply(rr) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(rr)
          }
          set onBeforeRender(rr) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(rr)
          }
          set onAfterRender(rr) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(rr)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(rr) {
            this._forcedOutputTexture = rr
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.Trr
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.jtr(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Lr, tr, br, kr, Sr, Rr) {
            let Nr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              yr = arguments.length > 7 ? arguments[7] : void 0,
              Br = arguments.length > 8 ? arguments[8] : void 0,
              ar = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Zr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              vr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              wr = arguments.length > 12 ? arguments[12] : void 0,
              xr = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              jr = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              gr = arguments.length > 15 ? arguments[15] : void 0,
              cr = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, pr.j)(this, Er), null), this.uniqueId = (0, pr.j)(this, Yr, void 0), this.width = ((0, pr.j)(this, Fr), (0, pr.j)(this, ir, -1)), this.height = ((0, pr.j)(this, nr), (0, pr.j)(this, Dr, -1)), this.nodeMaterialSource = ((0, pr.j)(this, Tr), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, pr.j)(this, Jr, void 0), this.clearColor = ((0, pr.j)(this, Wr), (0, pr.j)(this, Pr, void 0)), this.autoClear = ((0, pr.j)(this, or), (0, pr.j)(this, Or, !0)), this.forceAutoClearInAlphaMode = ((0, pr.j)(this, Ar), (0, pr.j)(this, dr, !1)), this.alphaConstants = ((0, pr.j)(this, Ir), (0, pr.j)(this, Xr, void 0)), this.animations = ((0, pr.j)(this, Mr), []), this.enablePixelPerfectMode = (0, pr.j)(this, hr, !1), this.forceFullscreenViewport = ((0, pr.j)(this, mr), (0, pr.j)(this, Gr, !0)), this.inspectableCustomProperties = (0, pr.j)(this, Qr), this.scaleMode = (0, pr.j)(this, Vr, 1), this.alwaysForcePOT = ((0, pr.j)(this, zr), (0, pr.j)(this, Ur, !1)), this._samples = ((0, pr.j)(this, rL), (0, pr.j)(this, LL, 1)), this.adaptScaleToCurrentViewport = ((0, pr.j)(this, tL), (0, pr.j)(this, pL, !1)), this.doNotSerialize = ((0, pr.j)(this, sL), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new sr.f(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Cr.n(1, 1), this._texelSize = Cr.n.Zero(), this.onActivateObservable = new Kr.c, this.onSizeChangedObservable = new Kr.c, this.onApplyObservable = new Kr.c, this.onBeforeRenderObservable = new Kr.c, this.onAfterRenderObservable = new Kr.c, this.pM = new Kr.c, er();
            let lr, fr = 1,
              ur = null;
            if (br && !Array.isArray(br)) {
              const rr = br;
              br = rr.uniforms ?? null, kr = rr.samplers ?? null, fr = rr.size ?? 1, Rr = rr.camera ?? null, Nr = rr.samplingMode ?? 1, yr = rr.engine, Br = rr.reusable, ar = Array.isArray(rr.defines) ? rr.defines.join("\n") : rr.defines ?? null, Zr = rr.textureType ?? 0, vr = rr.vertexUrl ?? "postprocess", wr = rr.indexParameters, xr = rr.blockCompilation ?? !1, jr = rr.textureFormat ?? 5, gr = rr.shaderLanguage ?? 0, ur = rr.uniformBuffers ?? null, cr = rr.extraInitializations, lr = rr.effectWrapper
            } else Sr && (fr = "number" === typeof Sr ? Sr : {
              width: Sr.width,
              height: Sr.height
            });
            if (this._useExistingThinPostProcess = !!lr, this._effectWrapper = lr ?? new qr.g({
                name: Lr,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: tr,
                engine: yr || Rr?.rM().zB(),
                uniforms: br,
                samplers: kr,
                uniformBuffers: ur,
                defines: ar,
                vertexUrl: vr,
                indexParameters: wr,
                blockCompilation: !0,
                shaderLanguage: gr,
                extraInitializations: void 0
              }), this.name = Lr, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Rr ? (this.Trr = Rr, this._scene = Rr.rM(), Rr.attachPostProcess(this), this._engine = this._scene.zB(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : yr && (this._engine = yr, this._engine.postProcesses.push(this)), this._options = fr, this.renderTargetSamplingMode = Nr || 1, this._reusable = Br || !1, this._textureType = Zr, this._textureFormat = jr, this._shaderLanguage = gr || 0, this._samplers = kr || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = tr, this._vertexUrl = vr, this._parameters = br || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = ur || [], this._indexParameters = wr, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Lr = [];
              this._gatherImports(this._engine.isWebGPU && !rr.ForceGLSL, Lr), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(xr, ar, cr, Lr)
            }
          }
          _gatherImports() {
            let rr = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? rr.push(Promise.all([tr.e(697).then((() => tr(65627)))])) : rr.push(Promise.all([tr.e(687).then((() => tr(65512)))]))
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
          shareOutputWith(rr) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = rr, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new sr.f(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              pr = arguments.length > 3 ? arguments[3] : void 0,
              sr = arguments.length > 4 ? arguments[4] : void 0,
              Kr = arguments.length > 5 ? arguments[5] : void 0,
              Cr = arguments.length > 6 ? arguments[6] : void 0,
              br = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(rr, Lr, tr, pr, sr, Kr, Cr, br), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(rr, Lr) {
            let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let sr = 0; sr < this._textureCache.length; sr++)
              if (this._textureCache[sr].texture.width === rr.width && this._textureCache[sr].texture.height === rr.height && this._textureCache[sr].postProcessChannel === tr && this._textureCache[sr].texture._generateDepthBuffer === Lr.generateDepthBuffer && this._textureCache[sr].texture.samples === Lr.samples) return this._textureCache[sr].texture;
            const pr = this._engine.createRenderTargetTexture(rr, Lr);
            return this._textureCache.push({
              texture: pr,
              postProcessChannel: tr,
              lastUsedRenderId: -1
            }), pr
          }
          _flushTextureCache() {
            const rr = this._renderId;
            for (let Lr = this._textureCache.length - 1; Lr >= 0; Lr--)
              if (rr - this._textureCache[Lr].lastUsedRenderId > 100) {
                let rr = !1;
                for (let tr = 0; tr < this._textures.length; tr++)
                  if (this._textures.data[tr] === this._textureCache[Lr].texture) {
                    rr = !0;
                    break
                  } rr || (this._textureCache[Lr].texture.dispose(), this._textureCache.splice(Lr, 1))
              }
          }
          resize(rr, Lr) {
            let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = rr, this.height = Lr;
            let Kr = null;
            if (tr)
              for (let kr = 0; kr < tr._postProcesses.length; kr++)
                if (null !== tr._postProcesses[kr]) {
                  Kr = tr._postProcesses[kr];
                  break
                } const Cr = {
                width: this.width,
                height: this.height
              },
              br = {
                generateMipMaps: pr,
                generateDepthBuffer: sr || Kr === this,
                generateStencilBuffer: (sr || Kr === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Cr, br, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Cr, br, 1)), this._texelSize.jtr(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let rr;
            if (this._shareOutputWithPostProcess) rr = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) rr = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Lr;
              rr = this.inputTexture;
              for (let tr = 0; tr < this._textureCache.length; tr++)
                if (this._textureCache[tr].texture === rr) {
                  Lr = this._textureCache[tr];
                  break
                } Lr && (Lr.lastUsedRenderId = this._renderId)
            }
            return rr
          }
          activate(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              tr = arguments.length > 2 ? arguments[2] : void 0;
            const pr = null === rr || void 0 !== rr.cameraRigMode ? rr || this.Trr : null,
              sr = pr?.rM() ?? rr,
              Kr = sr.zB(),
              Cr = Kr.getCaps().maxTextureSize,
              br = (Lr ? Lr.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              kr = (Lr ? Lr.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Sr = this._options.width || br,
              Rr = this._options.height || kr;
            const Nr = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let qr = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const rr = Kr.currentViewport;
                rr && (Sr *= rr.width, Rr *= rr.height)
              }(Nr || this.alwaysForcePOT) && (this._options.width || (Sr = Kr.needPOTTextures ? (0, yr.d)(Sr, Cr, this.scaleMode) : Sr), this._options.height || (Rr = Kr.needPOTTextures ? (0, yr.d)(Rr, Cr, this.scaleMode) : Rr)), this.width === Sr && this.height === Rr && (qr = this._getTarget()) || this.resize(Sr, Rr, pr, Nr, tr), this._textures.forEach((rr => {
                rr.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(rr, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return qr || (qr = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.jtr(br / Sr, kr / Rr), this._engine.bindFramebuffer(qr, 0, br, kr, this.forceFullscreenViewport)) : (this._scaleRatio.jtr(1, 1), this._engine.bindFramebuffer(qr, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(pr), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : sr.clearColor, sr._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), qr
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
            let rr;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.zB().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), rr = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", rr?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let rr = this._textureCache.length - 1; rr >= 0; rr--) this._textureCache[rr].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(rr) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = rr.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(rr) {
            let Lr;
            if (rr = rr || this.Trr, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Lr = this._parentContainer.postProcesses.indexOf(this), Lr > -1 && this._parentContainer.postProcesses.splice(Lr, 1), this._parentContainer = null), Lr = this._engine.postProcesses.indexOf(this), -1 !== Lr && this._engine.postProcesses.splice(Lr, 1), this.pM.notifyObservers(), rr) {
              if (rr.detachPostProcess(this), Lr = rr._postProcesses.indexOf(this), 0 === Lr && rr._postProcesses.length > 0) {
                const rr = this.Trr._getFirstPostProcess();
                rr && rr.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const rr = Sr.e.Serialize(this),
              Lr = this.getCamera() || this._scene && this._scene.activeCamera;
            return rr.customType = "BABYLON." + this.getClassName(), rr.cameraId = Lr ? Lr.id : null, rr.reusable = this._reusable, rr.textureType = this._textureType, rr.fragmentUrl = this._fragmentUrl, rr.parameters = this._parameters, rr.samplers = this._samplers, rr.uniformBuffers = this._uniformBuffers, rr.options = this._options, rr.defines = this._postProcessDefines, rr.textureFormat = this._textureFormat, rr.vertexUrl = this._vertexUrl, rr.indexParameters = this._indexParameters, rr
          }
          clone() {
            const Lr = this.serialize();
            Lr._engine = this._engine, Lr.cameraId = null;
            const tr = rr.Parse(Lr, this._scene, "");
            return tr ? (tr.onActivateObservable = this.onActivateObservable.clone(), tr.onSizeChangedObservable = this.onSizeChangedObservable.clone(), tr.onApplyObservable = this.onApplyObservable.clone(), tr.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), tr.onAfterRenderObservable = this.onAfterRenderObservable.clone(), tr._prePassEffectConfiguration = this._prePassEffectConfiguration, tr) : null
          }
          static Parse(rr, Lr, tr) {
            const pr = (0, Rr.d)(rr.customType);
            if (!pr || !pr._Parse) return null;
            const sr = Lr ? Lr.getCameraById(rr.cameraId) : null;
            return pr._Parse(rr, sr, Lr, tr)
          }
          static _Parse(Lr, tr, pr, sr) {
            return Sr.e.Parse((() => new rr(Lr.name, Lr.fragmentUrl, Lr.parameters, Lr.samplers, Lr.options, tr, Lr.renderTargetSamplingMode, Lr._engine, Lr.reusable, Lr.defines, Lr.textureType, Lr.vertexUrl, Lr.indexParameters, !1, Lr.textureFormat)), Lr, pr, sr)
          }
        }, (() => {
          const tr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Lr = [(0, kr.T)()], br = [(0, kr.T)()], Nr = [(0, kr.T)()], Br = [(0, kr.T)()], ar = [(0, kr.T)()], Zr = [(0, kr.r)()], vr = [(0, kr.T)()], wr = [(0, kr.T)()], xr = [(0, kr.T)()], jr = [(0, kr.T)()], gr = [(0, kr.T)()], cr = [(0, kr.T)()], lr = [(0, kr.T)()], fr = [(0, kr.T)()], ur = [(0, kr.T)("samples")], Hr = [(0, kr.T)()], (0, pr.h)(rr, null, br, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: rr => "name" in rr,
              get: rr => rr.name
            },
            metadata: tr
          }, null, Er), (0, pr.h)(rr, null, xr, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "alphaMode" in rr,
              get: rr => rr.alphaMode
            },
            metadata: tr
          }, null, Er), (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: rr => "uniqueId" in rr,
              get: rr => rr.uniqueId,
              set: (rr, Lr) => {
                rr.uniqueId = Lr
              }
            },
            metadata: tr
          }, Yr, Fr), (0, pr.h)(null, null, Nr, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: rr => "width" in rr,
              get: rr => rr.width,
              set: (rr, Lr) => {
                rr.width = Lr
              }
            },
            metadata: tr
          }, ir, nr), (0, pr.h)(null, null, Br, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: rr => "height" in rr,
              get: rr => rr.height,
              set: (rr, Lr) => {
                rr.height = Lr
              }
            },
            metadata: tr
          }, Dr, Tr), (0, pr.h)(null, null, ar, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "renderTargetSamplingMode" in rr,
              get: rr => rr.renderTargetSamplingMode,
              set: (rr, Lr) => {
                rr.renderTargetSamplingMode = Lr
              }
            },
            metadata: tr
          }, Jr, Wr), (0, pr.h)(null, null, Zr, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "clearColor" in rr,
              get: rr => rr.clearColor,
              set: (rr, Lr) => {
                rr.clearColor = Lr
              }
            },
            metadata: tr
          }, Pr, or), (0, pr.h)(null, null, vr, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: rr => "autoClear" in rr,
              get: rr => rr.autoClear,
              set: (rr, Lr) => {
                rr.autoClear = Lr
              }
            },
            metadata: tr
          }, Or, Ar), (0, pr.h)(null, null, wr, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "forceAutoClearInAlphaMode" in rr,
              get: rr => rr.forceAutoClearInAlphaMode,
              set: (rr, Lr) => {
                rr.forceAutoClearInAlphaMode = Lr
              }
            },
            metadata: tr
          }, dr, Ir), (0, pr.h)(null, null, jr, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: rr => "alphaConstants" in rr,
              get: rr => rr.alphaConstants,
              set: (rr, Lr) => {
                rr.alphaConstants = Lr
              }
            },
            metadata: tr
          }, Xr, Mr), (0, pr.h)(null, null, gr, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "enablePixelPerfectMode" in rr,
              get: rr => rr.enablePixelPerfectMode,
              set: (rr, Lr) => {
                rr.enablePixelPerfectMode = Lr
              }
            },
            metadata: tr
          }, hr, mr), (0, pr.h)(null, null, cr, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: rr => "forceFullscreenViewport" in rr,
              get: rr => rr.forceFullscreenViewport,
              set: (rr, Lr) => {
                rr.forceFullscreenViewport = Lr
              }
            },
            metadata: tr
          }, Gr, Qr), (0, pr.h)(null, null, lr, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "scaleMode" in rr,
              get: rr => rr.scaleMode,
              set: (rr, Lr) => {
                rr.scaleMode = Lr
              }
            },
            metadata: tr
          }, Vr, zr), (0, pr.h)(null, null, fr, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: rr => "alwaysForcePOT" in rr,
              get: rr => rr.alwaysForcePOT,
              set: (rr, Lr) => {
                rr.alwaysForcePOT = Lr
              }
            },
            metadata: tr
          }, Ur, rL), (0, pr.h)(null, null, ur, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: rr => "_samples" in rr,
              get: rr => rr._samples,
              set: (rr, Lr) => {
                rr._samples = Lr
              }
            },
            metadata: tr
          }, LL, tL), (0, pr.h)(null, null, Hr, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: rr => "adaptScaleToCurrentViewport" in rr,
              get: rr => rr.adaptScaleToCurrentViewport,
              set: (rr, Lr) => {
                rr.adaptScaleToCurrentViewport = Lr
              }
            },
            metadata: tr
          }, pL, sL), tr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: tr
          })
        })(), rr
      })(),
      ar = !1;

    function er() {
      ar || (ar = !0, Nr.e.prototype.setTextureFromPostProcess = function(rr, Lr, tr) {
        let pr = null;
        Lr && (Lr._forcedOutputTexture ? pr = Lr._forcedOutputTexture : Lr._textures.data[Lr._currentRenderTextureInd] && (pr = Lr._textures.data[Lr._currentRenderTextureInd])), this._bindTexture(rr, pr?.texture ?? null, tr)
      }, Nr.e.prototype.setTextureFromPostProcessOutput = function(rr, Lr, tr) {
        this._bindTexture(rr, Lr?._outputTexture?.texture ?? null, tr)
      }, br.b.prototype.setTextureFromPostProcess = function(rr, Lr) {
        this._engine.setTextureFromPostProcess(this._samplers[rr], Lr, rr)
      }, br.b.prototype.setTextureFromPostProcessOutput = function(rr, Lr) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[rr], Lr, rr)
      }, (0, Rr.h)("BABYLON.PostProcess", Br))
    }
  },
  55083: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      e: () => Kr
    });
    var pr = tr(55062),
      sr = tr(39303);
    class Kr extends pr.g {
      _gatherImports(rr, Lr) {
        rr ? (this._webGPUReady = !0, Lr.push(Promise.all([tr.e(704).then((() => tr(65675)))]))) : Lr.push(Promise.all([tr.e(705).then((() => tr(65680)))])), super._gatherImports(rr, Lr)
      }
      constructor(rr) {
        let Lr = arguments.length > 2 ? arguments[2] : void 0;
        const tr = {
          name: rr,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || sr.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Kr.FragmentUrl,
          ...Lr
        };
        tr.engine || (tr.engine = sr.c.LastCreatedEngine), super(tr)
      }
    }
    Kr.FragmentUrl = "pass";
    class Cr extends pr.g {
      _gatherImports(rr, Lr) {
        rr ? (this._webGPUReady = !0, Lr.push(Promise.all([tr.e(706).then((() => tr(65683)))]))) : Lr.push(Promise.all([tr.e(707).then((() => tr(65690)))])), super._gatherImports(rr, Lr)
      }
      constructor(rr) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: rr,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || sr.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Cr.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(rr) {
        if (!(rr < 0 || rr > 5)) switch (this._face = rr, this._face) {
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
    Cr.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);