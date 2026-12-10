export const id = 677;
export const ids = [677];
export const modules = {
  57712: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ms
    });
    var us = Gs(41119),
      ns = Gs(41092),
      cs = Gs(44985),
      Es = Gs(44662),
      Ks = Gs(44436),
      bs = Gs(42727),
      os = Gs(44646),
      Zs = Gs(44673),
      Us = Gs(41101),
      Ps = Gs(44398),
      xs = Gs(44614),
      qs = Gs(44713);
    class ks {
      get renderList() {
        return this._renderList
      }
      set renderList(ss) {
        this._renderList !== ss && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ss && (this._unObserveRenderList = (0, Us.h)(ss, this._renderListHasChanged)), this._renderList = ss)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(ss) {
        ss !== this._disableImageProcessing && (this._disableImageProcessing = ss, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ss) {
        this._disableDepthPrePass = ss, this._renderingManager.disableDepthPrePass = ss
      }
      get name() {
        return this._name
      }
      set name(ss) {
        if (this._name !== ss) {
          if (this._name = ss, this._sceneUBOs)
            for (let ss = 0; ss < this._sceneUBOs.length; ++ss) this._sceneUBOs[ss].name = `Scene ubo #${ss} for ${this.name}`;
          if (this._scene)
            for (let ss = 0; ss < this._renderPassIds.length; ++ss) {
              const ws = this._renderPassIds[ss];
              this._engine._renderPassNames[ws] = `${this._name}#${ss}`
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
      setMaterialForRendering(ss, ws) {
        let Gs;
        Gs = Array.isArray(ss) ? ss : [ss];
        for (let us = 0; us < Gs.length; ++us)
          for (let ss = 0; ss < this.options.numPasses; ++ss) {
            let ns = Gs[us];
            Gs[us].kN && (ns = Gs[us].dbs), ns.setMaterialForRenderPass(this._renderPassIds[ss], void 0 !== ws ? Array.isArray(ws) ? ws[ss] : ws : void 0)
          }
      }
      _freezeActiveMeshes(ss) {
        this._freezeActiveMeshesCancel = (0, Ps.d)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ss)
            for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ss, ws) => {
          this._freezeActiveMeshesCancel = null, ws ? (bs.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ss && bs.c.Error(ss)) : (bs.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ss && (bs.c.Error(ss), ss.stack && bs.c.Error(ss.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ss, ws, Gs) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ss, ws) => {
          const Gs = this._renderList ? this._renderList.length : 0;
          if (0 === ws && Gs > 0 || 0 === Gs)
            for (const us of this._scene.meshes) us._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new us.b, this.onAfterRenderObservable = new us.b, this.onBeforeRenderingManagerRenderObservable = new us.b, this.onAfterRenderingManagerRenderObservable = new us.b, this.onInitRenderingObservable = new us.b, this.onFinishRenderingObservable = new us.b, this.onFastPathRenderObservable = new us.b, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new xs.e(256), this._activeBoundingBoxes = new xs.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ss, this._scene = ws, this._engine = this._scene.NP(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Gs
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Zs.d(ws), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ss of this._scene.lights) ss.getTypeID() === qs.e.LIGHTTYPEID_CLUSTERED_CONTAINER && ss.isSupported && ss._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let ss = 0; ss < this.options.numPasses; ++ss) this._engine.releaseRenderPassId(this._renderPassIds[ss]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let ss = 0; ss < this.options.numPasses; ++ss) this._renderPassIds[ss] = this._engine.createRenderPassId(`${this.name}#${ss}`)
      }
      _createSceneUBO(ss, ws) {
        const Gs = this._scene.NP(),
          us = new os.c(Gs, void 0, ws, ss, void 0, !1);
        return us.addUniform("viewProjection", 16), ws && us.addUniform("viewProjectionR", 16), us.addUniform("view", 16), us.addUniform("projection", 16), us.addUniform("vEyePosition", 4), us.addUniform("inverseProjection", 16), us
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ss = this._engine._currentRenderTarget,
          ws = !(!ss || !ss.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ss = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ss} for ${this.name}`, ws)), this._sceneUBOIsMultiview.push(ws)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== ws && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, ws), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = ws);
        const Gs = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Gs.unbindEffect(), Gs
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(ss) {
        this._refreshRate = ss, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(ss, ws) {
        this.prepareRenderList(), this.initRender(ss, ws);
        const Gs = this._checkReadiness();
        return this.finishRender(), Gs
      }
      prepareRenderList() {
        const ss = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let ws = 0; ws < this._waitingRenderList.length; ws++) {
              const Gs = this._waitingRenderList[ws],
                us = ss.getMeshById(Gs);
              us && this.renderList.push(us)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ss = this._scene.meshes;
          for (let ws = 0; ws < ss.length; ws++) {
            const Gs = ss[ws];
            this.renderListPredicate(Gs) && this.renderList.push(Gs)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ss, ws) {
        const Gs = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Gs && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Gs.getViewMatrix(), Gs.getProjectionMatrix(!0)), this._scene._activeCamera = Gs, this._engine.setViewport(Gs.rigParent ? Gs.rigParent.viewport : Gs.viewport, ss, ws)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ss = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ss.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ss._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ss.activeCamera && ss.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ss.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ss], this.onBeforeRenderObservable.notifyObservers(ss);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ss);
        else {
          const ws = this._prepareRenderingManager(ss),
            Gs = this._scene.getOutlineRenderer?.(),
            us = Gs?.enabled;
          Gs && (Gs.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ss), this._renderingManager.render(this.customRenderFunction, ws, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ss), Gs && (Gs.enabled = us)
        }
        ws || this.onAfterRenderObservable.notifyObservers(ss), this._engine.currentRenderPassId = Gs
      }
      _checkReadiness() {
        const ss = this._scene,
          ws = this._engine.currentRenderPassId;
        let Gs = !0;
        ss.getViewMatrix() || ss.updateTransformMatrix();
        const us = this.options.numPasses;
        for (let ns = 0; ns < us && Gs; ns++) {
          const ws = this.renderList ? this.renderList : ss.frameGraph ? ss.meshes : ss.getActiveMeshes().data,
            cs = this.renderList || ss.frameGraph ? ws.length : ss.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[ns], this.onBeforeRenderObservable.notifyObservers(ns);
          let Es = null,
            Ks = cs;
          this.getCustomRenderList && (Es = this.getCustomRenderList(ns, ws, cs), Es && (Ks = Es.length)), Es || (Es = ws), this.options.doNotChangeAspectRatio || ss.updateTransformMatrix(!0);
          for (let ss = 0; ss < Ks && Gs; ++ss) {
            const ws = Es[ss];
            if (!ws.isEnabled() || ws.isBlocked || !ws.isVisible || !ws.JI) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(ws, this.refreshRate, !0)) {
                Gs = !1;
                continue
              }
            } else if (!ws.isReady(!0)) {
              Gs = !1;
              continue
            }
            let us = ws._edgesRenderer,
              ns = ws.hasThinInstances;
            if (ws.kN) {
              const ss = ws.dbs;
              ss.edgesShareWithInstances && ss._edgesRenderer?.isEnabled && (us = ss._edgesRenderer, ns = !0)
            } else ws.Abs && ws.edgesShareWithInstances && (ns = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && us?.isEnabled && (us.isReady(ns) || (Gs = !1))
          }
          if (this.renderParticles && ss.particlesEnabled) {
            const ws = this.particleSystemList || ss.xI;
            for (const ss of ws) ss.isReady() || (Gs = !1)
          }
          if (this.renderSprites && ss.spritesEnabled) {
            const ws = this.spriteManagerList || ss.spriteManagers;
            if (ws)
              for (const us of ws) ss.activeCamera && 0 === (us.layerMask & ss.activeCamera.layerMask) || us.isReady && !us.isReady() && (Gs = !1)
          }
          this.onAfterRenderObservable.notifyObservers(ns), us > 1 && (ss.incrementRenderId(), ss.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = ws, Gs
      }
      _prepareRenderingManager() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = this._scene;
        let us, ns, cs = null;
        const Es = this.renderList ? this.renderList : Gs.frameGraph ? Gs.meshes : Gs.getActiveMeshes().data,
          Ks = this.renderList || Gs.frameGraph ? Es.length : Gs.getActiveMeshes().length;
        if (this.getCustomRenderList && (cs = this.getCustomRenderList(ss, Es, Ks)), cs) us = cs.length, ns = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !ws && !this._engine.isWebGPU) return Es;
          this._defaultRenderListPrepared = !0, cs = Es, us = Ks, ns = !this.renderList || this.forceLayerMaskCheck
        }
        const bs = Gs.activeCamera,
          os = this.cameraForLOD ?? bs,
          Zs = Gs.getBoundingBoxRenderer?.();
        if (Gs._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Zs) {
            Zs.reset();
            for (let ss = 0; ss < this._activeBoundingBoxes.length; ss++) {
              const ws = this._activeBoundingBoxes.data[ss];
              Zs.renderList.push(ws)
            }
          }
          return cs
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Zs && Zs.reset(), this.renderMeshes) {
          const ss = Gs.getRenderId(),
            ws = Gs.getFrameId();
          for (let Es = 0; Es < us; Es++) {
            const us = cs[Es];
            if (us && !us.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(us, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!us.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let cs, Es;
              if (os) {
                const ss = us._internalAbstractMeshDataInfo._currentLOD.get(os);
                ss && ss[1] === ws ? cs = ss[0] : (cs = Gs.customLODSelector ? Gs.customLODSelector(us, os) : us.getLOD(os), ss ? (ss[0] = cs, ss[1] = ws) : us._internalAbstractMeshDataInfo._currentLOD.set(os, [cs, ws]))
              } else cs = us;
              if (!cs) continue;
              if (cs !== us && 0 !== cs.billboardMode && cs.computeWorldMatrix(), cs._preActivateForIntermediateRendering(ss), Es = !(!ns || !bs) && 0 === (us.layerMask & bs.layerMask), us.isEnabled() && us.isVisible && us.JI && !Es) {
                if (this._activeMeshes.push(us), cs._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, cs !== us && cs._activate(ss, !0), this.enableBoundingBoxRendering && Zs && Zs._preActiveMesh(us), us._activate(ss, !0) && us.JI.length) {
                  us.kN ? us._internalAbstractMeshDataInfo._actAsRegularMesh && (cs = us) : cs._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, cs._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Gs._prepareSkeleton(cs);
                  for (let ss = 0; ss < cs.JI.length; ss++) {
                    const ws = cs.JI[ss];
                    this.enableBoundingBoxRendering && Zs && Zs._evaluateSubMesh(us, ws), this._renderingManager.dispatch(ws, cs)
                  }
                }
                us._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Zs && ws)
          for (let Us = 0; Us < Zs.renderList.length; Us++) {
            const ss = Zs.renderList.data[Us];
            this._activeBoundingBoxes.push(ss)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ss = this.particleSystemList || Gs.xI;
          for (let ws = 0; ws < ss.length; ws++) {
            const Gs = ss[ws],
              us = Gs.emitter;
            Gs.isStarted() && us && (!us.position || us.isEnabled()) && this._renderingManager.dispatchParticles(Gs)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return cs
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ss, ws, Gs, us)
      }
      setRenderingAutoClearDepthStencil(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ss, ws, Gs, us), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ss = new ks(this.name, this._scene, this.options);
        return this.renderList && (ss.renderList = this.renderList.slice(0)), ss
      }
      dispose() {
        const ss = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          ws = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Gs = 0; Gs < ws; Gs++) {
          const ws = ss[Gs];
          ws && void 0 !== ws.getMaterialForRenderPass(this.renderPassId) && ws.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Gs of this._sceneUBOs) Gs.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === ks.REFRESHRATE_RENDER_ONCE && (this.refreshRate = ks.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    ks.REFRESHRATE_RENDER_ONCE = 0, ks.REFRESHRATE_RENDER_ONEVERYFRAME = 1, ks.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Qs = Gs(44391);
    class Ms extends cs.d {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(ss) {
        this._objectRenderer.renderListPredicate = ss
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(ss) {
        this._objectRenderer.renderList = ss
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(ss) {
        this._objectRenderer.particleSystemList = ss
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(ss) {
        this._objectRenderer.getCustomRenderList = ss
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(ss) {
        this._objectRenderer.renderParticles = ss
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(ss) {
        this._objectRenderer.renderSprites = ss
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(ss) {
        this._objectRenderer.enableBoundingBoxRendering = ss
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(ss) {
        this._objectRenderer.enableOutlineRendering = ss
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(ss) {
        this._objectRenderer.forceLayerMaskCheck = ss
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(ss) {
        this._objectRenderer.activeCamera = ss
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(ss) {
        this._objectRenderer.cameraForLOD = ss
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(ss) {
        this._objectRenderer.disableImageProcessing = ss
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(ss) {
        this._objectRenderer.customIsReadyFunction = ss
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(ss) {
        this._objectRenderer.customRenderFunction = ss
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(ss) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(ss)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(ss) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ss)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(ss) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ss)
      }
      set onClear(ss) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(ss)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(ss) {
        this._objectRenderer._waitingRenderList = ss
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
      setMaterialForRendering(ss, ws) {
        this._objectRenderer.setMaterialForRendering(ss, ws)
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
      set boundingBoxSize(ss) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(ss)) return;
        this._boundingBoxSize = ss;
        const ws = this.RY();
        ws && ws.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ss, ws, Gs) {
        let Es, Ks, os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Zs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Us = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : cs.d.TRILINEAR_SAMPLINGMODE,
          qs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Qs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Ms = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          ls = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Cs = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          ms = arguments.length > 13 ? arguments[13] : void 0,
          gs = arguments.length > 14 ? arguments[14] : void 0,
          rs = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Ds = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          ys = !0,
          Fs = !1;
        if ("object" === typeof os) {
          const ss = os;
          os = !!ss.generateMipMaps, Zs = ss.doNotChangeAspectRatio ?? !0, Us = ss.type ?? 0, Ps = !!ss.isCube, xs = ss.samplingMode ?? cs.d.TRILINEAR_SAMPLINGMODE, qs = ss.generateDepthBuffer ?? !0, Qs = !!ss.generateStencilBuffer, Ms = !!ss.isMulti, ls = ss.format ?? 5, Cs = !!ss.delayAllocation, ms = ss.samples, gs = ss.creationFlags, rs = !!ss.noColorAttachment, Ds = !!ss.useSRGBBuffer, Es = ss.colorAttachment, ys = ss.gammaSpace ?? ys, Ks = ss.existingObjectRenderer, Fs = !!ss.enableClusteredLights
        }
        if (super(null, Gs, !os, void 0, xs, void 0, void 0, void 0, void 0, ls), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new us.b, this.onAfterUnbindObservable = new us.b, this.onClearObservable = new us.b, this.onResizeObservable = new us.b, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = ns.o.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Gs = this.RY())) return;
        const zs = this.RY().NP();
        this._gammaSpace = ys, this._coordinatesMode = cs.d.PROJECTION_MODE, this.name = ss, this.isRenderTarget = !0, this._initialSizeParameter = ws, this._dontDisposeObjectRenderer = !!Ks, this._processSizeParameter(ws), this._objectRenderer = Ks ?? new ks(ss, Gs, {
          numPasses: Ps ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Zs,
          enableClusteredLights: Fs
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ss = this._scene;
          if (!this._disableEngineStages)
            for (const ws of ss._beforeRenderTargetClearStage) ws.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(zs) : this.skipInitialClear || zs.clear(this.clearColor ?? ss.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ss.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const ws of ss._beforeRenderTargetDrawStage) ws.action(this, this._currentFaceIndex, this._currentLayer);
          zs._debugPushGroup && zs._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (zs._debugPopGroup && zs._debugPopGroup(), !this._disableEngineStages)
            for (const ws of this._scene._afterRenderTargetDrawStage) ws.action(this, this._currentFaceIndex, this._currentLayer);
          const ss = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const ws of this._scene._afterRenderTargetPostProcessStage) ws.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ss), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), zs) : bs.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(zs) : this.skipInitialClear || zs.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = zs.onResizeObservable.add((() => {})), this._generateMipMaps = !!os, this._doNotChangeAspectRatio = Zs, Ms || (this._renderTargetOptions = {
          generateMipMaps: os,
          type: Us,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: qs,
          generateStencilBuffer: Qs,
          samples: ms,
          creationFlags: gs,
          noColorAttachment: rs,
          useSRGBBuffer: Ds,
          colorAttachment: Es,
          label: this.name
        }, this.samplingMode === cs.d.NEAREST_SAMPLINGMODE && (this.wrapU = cs.d.CLAMP_ADDRESSMODE, this.wrapV = cs.d.CLAMP_ADDRESSMODE), Cs || (Ps ? (this._renderTarget = Gs.NP().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = cs.d.INVCUBIC_MODE, this._textureMatrix = ns.d.Identity()) : this._renderTarget = Gs.NP().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== ms && (this.samples = ms)))
      }
      createDepthStencilTexture() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          cs = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ss, ws, Gs, us, ns, cs)
      }
      _processSizeParameter(ss) {
        if (ss.ratio) {
          this._sizeRatio = ss.ratio;
          const ws = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(ws.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(ws.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = ss
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(ss) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(ss))
      }
      addPostProcess(ss) {
        if (!this._postProcessManager) {
          const ss = this.RY();
          if (!ss) return;
          this._postProcessManager = new Es.e(ss), this._postProcesses = new Array
        }
        this._postProcesses.push(ss), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (ss)
            for (const ss of this._postProcesses) ss.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(ss) {
        if (!this._postProcesses) return;
        const ws = this._postProcesses.indexOf(ss); - 1 !== ws && (this._postProcesses.splice(ws, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(ss) {
        this._objectRenderer.refreshRate = ss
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
        const ss = this._size.layers;
        if (ss) return ss;
        const ws = this._size.depth;
        return ws || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ss) {
        const ws = Math.max(1, this.getRenderSize() * ss);
        this.resize(ws)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ss) {
        const ws = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Gs = this.RY();
        Gs && (this._processSizeParameter(ss), this._renderTarget = ws ? Gs.NP().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Gs.NP().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ss, ws)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Gs(57724))).then((ss => this._dumpTools = ss))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ss = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ss
      }
      _render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = this.RY();
        if (!Gs) return;
        void 0 !== this.useCameraPostProcesses && (ss = this.useCameraPostProcesses);
        const us = Gs.NP();
        if (us._debugPushGroup && us._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let ns = 0; ns < 6; ns++) this._renderToTarget(ns, ss, ws), Gs.incrementRenderId(), Gs.resetCachedMaterial();
          else this._renderToTarget(0, ss, ws);
        else
          for (let ns = 0; ns < this.getRenderLayers(); ns++) this._renderToTarget(0, ss, ws, ns), Gs.incrementRenderId(), Gs.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), us._debugPopGroup && us._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ss, ws) {
        const Gs = ss * ws,
          us = (0, Ks.o)(Gs + 16384 / (128 + Gs));
        return Math.min((0, Ks.b)(ss), us)
      }
      _bindFrameBuffer() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gs = this.RY();
        if (!Gs) return;
        const us = Gs.NP();
        this._renderTarget && us.bindFramebuffer(this._renderTarget, this.isCube ? ss : void 0, void 0, void 0, this.ignoreCameraViewport, 0, ws)
      }
      _unbindFrameBuffer(ss, ws) {
        this._renderTarget && ss.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(ws)
        }))
      }
      _prepareFrame(ss, ws, Gs, us) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(ws, Gs) : us && ss.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(ws, Gs)
      }
      _renderToTarget(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ns = this.RY();
        if (!ns) return;
        const cs = ns.NP();
        this._currentFaceIndex = ss, this._currentLayer = us, this._currentUseCameraPostProcess = ws, this._currentDumpForDebug = Gs, this._prepareFrame(ns, ss, us, ws), this._objectRenderer.render(ss + us, !0), this._unbindFrameBuffer(cs, ss), this._texture && this.isCube && 5 === ss && cs.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ss, ws, Gs, us)
      }
      setRenderingAutoClearDepthStencil(ss, ws) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ss, ws)
      }
      clone() {
        const ss = this.getSize(),
          ws = new Ms(this.name, ss, this.RY(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return ws.hasAlpha = this.hasAlpha, ws.level = this.level, ws.coordinatesMode = this.coordinatesMode, this.renderList && (ws.renderList = this.renderList.slice(0)), ws
      }
      serialize() {
        if (!this.name) return null;
        const ss = super.serialize();
        if (ss.renderTargetSize = this.getRenderSize(), ss.renderList = [], this.renderList)
          for (let ws = 0; ws < this.renderList.length; ws++) ss.renderList.push(this.renderList[ws].id);
        return ss
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.RY().NP().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ss = this.RY();
        if (!ss) return;
        let ws = ss.customRenderTargets.indexOf(this);
        ws >= 0 && ss.customRenderTargets.splice(ws, 1);
        for (const Gs of ss.cameras) ws = Gs.customRenderTargets.indexOf(this), ws >= 0 && Gs.customRenderTargets.splice(ws, 1);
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
    Ms.REFRESHRATE_RENDER_ONCE = ks.REFRESHRATE_RENDER_ONCE, Ms.REFRESHRATE_RENDER_ONEVERYFRAME = ks.REFRESHRATE_RENDER_ONEVERYFRAME, Ms.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = ks.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Ms.prototype, "noPrePassRenderer") || Object.defineProperty(Ms.prototype, "noPrePassRenderer", (0, Qs.f)("RenderTargetTexture", "noPrePassRenderer"))
  },
  57694: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os,
      e: () => Zs
    });
    var us = Gs(44657),
      ns = Gs(42067),
      cs = Gs(41119),
      Es = Gs(44368),
      Ks = Gs(44823);
    const bs = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class os {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs;
        this._fullscreenViewport = new ns.d(0, 0, 1, 1);
        const Gs = ws.positions ?? bs.positions,
          cs = ws.indices ?? bs.indices;
        this.engine = ss, this._vertexBuffers = {
          [us.h.PositionKind]: new us.h(ss, Gs, us.h.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ss.createIndexBuffer(cs), this._indexBufferLength = cs.length, this._onContextRestoredObserver = ss.fP.add((() => {
          this._indexBuffer = ss.createIndexBuffer(cs);
          for (const ss in this._vertexBuffers) {
            this._vertexBuffers[ss]._rebuild()
          }
        }))
      }
      setViewport() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(ss)
      }
      bindBuffers(ss) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, ss)
      }
      applyEffectWrapper(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = ws, this.engine.stencilState.stencilTest = Gs, this.engine.enableEffect(ss.drawWrapper), this.bindBuffers(ss.effect), ss.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(ss) {
        return void 0 !== ss.renderTarget
      }
      render(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ss.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Gs = null === ws ? null : this._isRenderTargetTexture(ws) ? ws.renderTarget : ws;
        Gs && this.engine.bindFramebuffer(Gs), this.applyEffectWrapper(ss), this.draw(), Gs && this.engine.unBindFramebuffer(Gs), this.restoreStates()
      }
      dispose() {
        const ss = this._vertexBuffers[us.h.PositionKind];
        ss && (ss.dispose(), delete this._vertexBuffers[us.h.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.fP.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Zs {
      static RegisterShaderCodeProcessing(ss, ws) {
        ws ? Zs._CustomShaderCodeProcessing[ss ?? ""] = ws : delete Zs._CustomShaderCodeProcessing[ss ?? ""]
      }
      static _GetShaderCodeProcessing(ss) {
        return Zs._CustomShaderCodeProcessing[ss] ?? Zs._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(ss) {
        this.options.name = ss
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
      set effect(ss) {
        this._drawWrapper.effect = ss
      }
      constructor(ss) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new cs.b(void 0, !0), this.onApplyObservable = new cs.b, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...ss,
          name: ss.name || "effectWrapper",
          engine: ss.engine,
          uniforms: ss.uniforms || ss.uniformNames || [],
          uniformNames: void 0,
          samplers: ss.samplers || ss.samplerNames || [],
          samplerNames: void 0,
          attributeNames: ss.attributeNames || ["position"],
          uniformBuffers: ss.uniformBuffers || [],
          defines: ss.defines || "",
          useShaderStore: ss.useShaderStore || !1,
          vertexUrl: ss.vertexUrl || ss.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: ss.fragmentShader || "pass",
          indexParameters: ss.indexParameters,
          blockCompilation: ss.blockCompilation || !1,
          shaderLanguage: ss.shaderLanguage || 0,
          onCompiled: ss.onCompiled || void 0,
          extraInitializations: ss.extraInitializations || void 0,
          extraInitializationsAsync: ss.extraInitializationsAsync || void 0,
          useAsPostProcess: ss.useAsPostProcess ?? !1,
          allowEmptySourceTexture: ss.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), ss.vertexUrl || ss.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.fP.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Ks.e(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const ws = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, ws, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          us = arguments.length > 2 ? arguments[2] : void 0,
          ns = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, ns && this._importPromises.push(...ns);
        const cs = this.options.engine.isWebGPU && !Zs.ForceGLSL;
        this._gatherImports(cs, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(cs && this._webGPUReady ? Gs.e(730).then((() => Gs(68372))) : Gs.e(719).then((() => Gs(68220)))), void 0 !== us && us(cs, this._importPromises), cs && this._webGPUReady && (this.options.shaderLanguage = 1), ss || this.updateEffect(ws)
      }
      updateEffect() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          us = arguments.length > 3 ? arguments[3] : void 0,
          ns = arguments.length > 4 ? arguments[4] : void 0,
          cs = arguments.length > 5 ? arguments[5] : void 0,
          Ks = arguments.length > 6 ? arguments[6] : void 0,
          bs = arguments.length > 7 ? arguments[7] : void 0;
        const os = Zs._GetShaderCodeProcessing(this.name);
        if (os?.defineCustomBindings) {
          const us = ws?.slice() ?? [];
          us.push(...this.options.uniforms);
          const ns = Gs?.slice() ?? [];
          ns.push(...this.options.samplers), ss = os.defineCustomBindings(this.name, ss, us, ns), ws = us, Gs = ns
        }
        this.options.defines = ss || "";
        const Us = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let Ps;
        Ps = this.options.extraInitializationsAsync ? async () => {
          await (Us?.()), await this.options.extraInitializationsAsync()
        }: Us, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Ks ?? this._shaderPath.vertex,
          fragment: bs ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: ws || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Gs || this.options.samplers,
          defines: null !== ss ? ss : "",
          fallbacks: null,
          onCompiled: ns ?? this.options.onCompiled,
          onError: cs ?? null,
          indexParameters: us || this.options.indexParameters,
          processCodeAfterIncludes: os?.processCodeAfterIncludes ? (ss, ws) => os.processCodeAfterIncludes(this.name, ss, ws) : null,
          processFinalCode: os?.processFinalCode ? (ss, ws) => os.processFinalCode(this.name, ss, ws) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: Ps
        }, this.options.engine) : this._drawWrapper.effect = new Es.d(this._shaderPath, this.options.attributeNames, ws || this.options.uniforms, Gs || this.options.samplerNames, this.options.engine, ss, void 0, ns || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, Ps), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ss && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Zs._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.NP().fP.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Zs.ForceGLSL = !1, Zs._CustomShaderCodeProcessing = {}
  },
  57724: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      Dispose: () => ls,
      DumpData: () => Ms,
      DumpDataAsync: () => Qs,
      DumpFramebuffer: () => ks,
      DumpTools: () => Cs,
      EncodeImageAsync: () => qs,
      RegisterDumpTools: () => gs
    });
    var us = Gs(44511),
      ns = Gs(57694),
      cs = Gs(44603),
      Es = Gs(41124),
      Ks = Gs(41116),
      bs = Gs(42727),
      os = Gs(44567),
      Zs = Gs(44513);
    let Us = null;
    async function Ps() {
      return Us || (Us = async function() {
        const ss = Ks.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ss instanceof OffscreenCanvas && bs.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: ws
        } = await Promise.resolve().then((() => Gs(44363)));
        if (!ws.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const us = new ws(ss, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Ks.c.Instances.pop(), Ks.c.OnEnginesDisposedObservable.add((ss => {
          us && ss !== us && !us.IH && 0 === Ks.c.Instances.length && ls()
        })), us.getCaps().parallelShaderCompile = void 0;
        const cs = new ns.c(us),
          {
            passPixelShader: Es
          } = await Gs.e(738).then((() => Gs(68423))),
          os = new ns.e({
            engine: us,
            name: Es.name,
            fragmentShader: Es.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ss,
          dumpEngine: {
            engine: us,
            renderer: cs,
            wrapper: os
          }
        }
      }()), await Us
    }
    let xs = (() => {
      var ss;
      let ws, Gs = [];
      return ss = class {
        static async EncodeImageAsync(ss, ws, Gs, us, ns, Es) {
          const Ks = await Ps(),
            bs = Ks.dumpEngine;
          bs.engine.setSize(ws, Gs, !0);
          const os = bs.engine.createRawTexture(ss, ws, Gs, 5, !1, !ns, 1);
          return bs.renderer.setViewport(), bs.renderer.applyEffectWrapper(bs.wrapper), bs.wrapper.effect._bindTexture("textureSampler", os), bs.renderer.draw(), os.dispose(), await new Promise(((ss, ws) => {
            cs.h.ToBlob(Ks.canvas, (Gs => {
              Gs ? ss(Gs) : ws(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), us, Es)
          }))
        }
      }, (() => {
        const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [Zs.k], (0, us.f)(ss, null, ws, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ss => "EncodeImageAsync" in ss,
            get: ss => ss.EncodeImageAsync
          },
          metadata: ns
        }, null, Gs), ns && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ns
        }), (0, us.g)(ss, Gs)
      })(), ss
    })();
    const qs = xs.EncodeImageAsync;
    async function ks(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        cs = arguments.length > 5 ? arguments[5] : void 0,
        Es = arguments.length > 6 ? arguments[6] : void 0;
      const Ks = await Gs.readPixels(0, 0, ss, ws);
      Ms(ss, ws, new Uint8Array(Ks.buffer), us, ns, cs, !0, void 0, Es)
    }
    async function Qs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ns = arguments.length > 4 ? arguments[4] : void 0,
        Ks = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Zs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Us = arguments.length > 7 ? arguments[7] : void 0;
      if (Gs instanceof Float32Array) {
        const ss = new Uint8Array(Gs.length);
        let ws = Gs.length;
        for (; ws--;) {
          const us = Gs[ws];
          ss[ws] = Math.round(255 * (0, Es.Clamp)(us))
        }
        Gs = ss
      }
      const Ps = await xs.EncodeImageAsync(Gs, ss, ws, us, Ks, Us);
      void 0 !== ns && cs.h.DownloadBlob(Ps, ns), Ps.type !== us && bs.c.Warn(`DumpData: The requested mimeType '${us}' is not supported. The result has mimeType '${Ps.type}' instead.`);
      const qs = await Ps.arrayBuffer();
      return Zs ? qs : `data:${us};base64,${(0,os.h)(qs)}`
    }

    function Ms(ss, ws, Gs, us) {
      let ns = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== ns || us || (ns = ""), Qs(ss, ws, Gs, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", ns, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ss => {
        us && us(ss)
      }))
    }

    function ls() {
      Us && (Us?.then((ss => {
        ss.canvas instanceof HTMLCanvasElement && ss.canvas.remove(), ss.dumpEngine && (ss.dumpEngine.engine.dispose(), ss.dumpEngine.renderer.dispose(), ss.dumpEngine.wrapper.dispose())
      })), Us = null)
    }
    const Cs = {
      DumpData: Ms,
      DumpDataAsync: Qs,
      DumpFramebuffer: ks,
      Dispose: ls
    };
    let ms = !1;

    function gs() {
      if (ms) return;
      ms = !0;
      cs.h.DumpData = Ms, cs.h.DumpDataAsync = Qs, cs.h.DumpFramebuffer = ks
    }
  },
  57707: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => xs,
      g: () => qs,
      k: () => ks
    });
    var us = Gs(44985),
      ns = Gs(57712),
      cs = Gs(44511),
      Es = Gs(57691),
      Ks = Gs(44535),
      bs = Gs(57719),
      os = Gs(44513);
    class Zs extends Es.e {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(ss, ws) {
        let Gs = arguments.length > 4 ? arguments[4] : void 0;
        const us = {
          size: "number" === typeof ws ? ws : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: Gs,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...ws
        };
        super(ss, bs.f.FragmentUrl, {
          effectWrapper: "number" !== typeof ws && ws.effectWrapper ? void 0 : new bs.f(ss, Gs, us),
          ...us
        })
      }
      static _Parse(ss, ws, Gs, us) {
        return Ks.b.Parse((() => new Zs(ss.name, ss.options, ws, ss.renderTargetSamplingMode, ss._engine, ss.reusable)), ss, Gs, us)
      }
    }(() => {
      var ss;
      let ws, Gs = Es.e,
        us = [];
      ss = class extends Gs {
        get face() {
          return this._effectWrapper.face
        }
        set face(ss) {
          this._effectWrapper.face = ss
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ss, ws) {
          let Gs = arguments.length > 4 ? arguments[4] : void 0;
          const ns = {
            size: "number" === typeof ws ? ws : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Gs,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...ws
          };
          super(ss, bs.f.FragmentUrl, {
            effectWrapper: "number" !== typeof ws && ws.effectWrapper ? void 0 : new bs.e(ss, Gs, ns),
            ...ns
          }), (0, cs.g)(this, us)
        }
        static _Parse(ws, Gs, us, ns) {
          return Ks.b.Parse((() => new ss(ws.name, ws.options, Gs, ws.renderTargetSamplingMode, ws._engine, ws.reusable)), ws, us, ns)
        }
      }, (() => {
        const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(Gs[Symbol.metadata] ?? null) : void 0;
        ws = [(0, os.P)()], (0, cs.f)(ss, null, ws, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ss => "face" in ss,
            get: ss => ss.face
          },
          metadata: ns
        }, null, us), ns && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ns
        })
      })()
    })();
    var Us = Gs(41124),
      Ps = Gs(44575);

    function xs(ss, ws, Gs, us, ns, cs, Ks, bs) {
      const os = ws.NP();
      return ws.isReady = !1, ns = ns ?? ws.samplingMode, us = us ?? ws.type, cs = cs ?? ws.format, Ks = Ks ?? ws.width, bs = bs ?? ws.height, -1 === us && (us = 0), new Promise((Zs => {
        const Us = new Es.e("postprocess", ss, null, null, 1, null, ns, os, !1, void 0, us, void 0, null, !1, cs);
        Us.externalTextureSamplerBinding = !0;
        const Ps = os.createRenderTargetTexture({
          width: Ks,
          height: bs
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: ns,
          type: us,
          format: cs
        });
        Us.onEffectCreatedObservable.addOnce((ss => {
          ss.executeWhenCompiled((() => {
            Us.onApply = ss => {
              ss._bindTexture("textureSampler", ws), ss.setFloat2("scale", 1, 1)
            }, Gs.postProcessManager.directRender([Us], Ps, !0), os.restoreDefaultFramebuffer(), os._releaseTexture(ws), Us && Us.dispose(), Ps._swapAndDie(ws), ws.type = us, ws.format = 5, ws.isReady = !0, Zs(ws)
          }))
        }))
      }))
    }
    async function qs(ss, ws, cs) {
      let Ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        os = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Zs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(ss) {
        if (ss.isReady()) return;
        if (ss.loadingError) throw new Error(ss.errorObject?.message || `Texture ${ss.name} errored while loading.`);
        const ws = ss.onLoadObservable;
        if (ws) return await new Promise((ss => ws.addOnce((() => ss()))));
        const Gs = ss._texture?.onLoadedObservable;
        if (Gs) return await new Promise((ss => Gs.addOnce((() => ss()))));
        throw new Error(`Cannot determine readiness of texture ${ss.name}.`)
      }(ss);
      const Ps = ss.getInternalTexture(),
        xs = ss.is3D || !!Ps?.is3D,
        {
          width: qs,
          height: ks
        } = ss.getSize(),
        Qs = ws ?? qs,
        Ms = cs ?? ks;
      if (os || xs || function(ss) {
          switch (ss) {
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
        }(ss.textureFormat) || Qs !== qs || Ms !== ks) {
        if (ss.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${os?"RTT":"compression"} is not supported.`);
        return await async function(ss, ws, cs, Ks, bs) {
          let os = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Zs = ss.RY(),
            Us = Zs.NP(),
            Ps = ss.getInternalTexture(),
            xs = ss.is3D || !!Ps?.is3D;
          let qs;
          if (Us.isWebGPU ? xs ? await Gs.e(734).then((() => Gs(68407))) : ss.isCube ? await Gs.e(735).then((() => Gs(68413))) : await Gs.e(736).then((() => Gs(68416))) : xs ? await Gs.e(731).then((() => Gs(68388))) : ss.isCube ? await Gs.e(732).then((() => Gs(68390))) : await Gs.e(733).then((() => Gs(68398))), xs) qs = new Es.e("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: us.d.NEAREST_NEAREST_MIPNEAREST,
            engine: Us,
            shaderLanguage: Us.isWebGPU ? 1 : 0
          });
          else if (ss.isCube) {
            const ss = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            qs = new Es.e("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: us.d.NEAREST_NEAREST_MIPNEAREST,
              engine: Us,
              defines: ss[Ks],
              shaderLanguage: Us.isWebGPU ? 1 : 0
            })
          } else qs = new Es.e("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: us.d.NEAREST_NEAREST_MIPNEAREST,
            engine: Us,
            shaderLanguage: Us.isWebGPU ? 1 : 0
          });
          await new Promise((ss => {
            qs.onEffectCreatedObservable.addOnce((ws => {
              ws.executeWhenCompiled((() => {
                ss(0)
              }))
            }))
          }));
          const ks = new ns.b("temp", {
            width: ws,
            height: cs
          }, Zs, !1);
          qs.onApply = function(ws) {
            ws.setTexture("textureSampler", ss), ws.setFloat("lod", bs), ws.setInt("gamma", ss.gammaSpace ? 1 : 0), xs && ws.setFloat("slice", os)
          };
          try {
            if (ks.renderTarget && Ps) {
              const Gs = Ps.samplingMode;
              0 !== bs ? ss.updateSamplingMode(us.d.NEAREST_NEAREST_MIPNEAREST) : ss.updateSamplingMode(us.d.NEAREST_NEAREST), Zs.postProcessManager.directRender([qs], ks.renderTarget, !0), ss.updateSamplingMode(Gs);
              const ns = await Us.readPixels(0, 0, ws, cs),
                Es = new Uint8Array(ns.buffer, ns.byteOffset, ns.byteLength);
              return Us.unBindFramebuffer(ks.renderTarget), Es
            }
            throw Error("Render to texture failed.")
          } finally {
            ks.dispose(), qs.dispose()
          }
        }(ss, Qs, Ms, Ks, bs, Zs)
      }
      let ls = await ss.readPixels(Ks, bs);
      if (!ls) throw new Error(`Failed to read pixels from texture ${ss.name}.`);
      if (ls instanceof Float32Array) {
        const ss = new Uint8Array(ls.length);
        let ws = ls.length;
        for (; ws--;) {
          const Gs = ls[ws];
          ss[ws] = Math.round(255 * (0, Us.Clamp)(Gs))
        }
        ls = ss
      }
      const Cs = Qs * Ms,
        ms = 4 * Cs;
      if (ls.length !== ms) {
        const ss = 0 === Cs ? 0 : ls.length / Cs;
        if (1 === ss || 2 === ss || 3 === ss) {
          const ws = new Uint8Array(ms);
          for (let Gs = 0, us = 0, ns = 0; Gs < Cs; Gs++, ns += 4) {
            const Gs = ls[us++];
            if (1 === ss) {
              ws[ns] = Gs, ws[ns + 1] = Gs, ws[ns + 2] = Gs, ws[ns + 3] = 255;
              continue
            }
            const cs = ls[us++];
            2 !== ss ? (ws[ns] = Gs, ws[ns + 1] = cs, ws[ns + 2] = ls[us++], ws[ns + 3] = 255) : (ws[ns] = Gs, ws[ns + 1] = cs, ws[ns + 2] = 0, ws[ns + 3] = 255)
          }
          return ws
        }
      }
      return ls
    }
    const ks = {
      CreateResizedCopy: function(ss, ws, Gs) {
        let cs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Es = ss.RY(),
          Ks = Es.NP(),
          bs = new ns.b("resized" + ss.name, {
            width: ws,
            height: Gs
          }, Es, !ss.noMipmap, !0, ss._texture.type, !1, ss.samplingMode, !1);
        bs.wrapU = ss.wrapU, bs.wrapV = ss.wrapV, bs.uOffset = ss.uOffset, bs.vOffset = ss.vOffset, bs.uScale = ss.uScale, bs.vScale = ss.vScale, bs.uAng = ss.uAng, bs.vAng = ss.vAng, bs.wAng = ss.wAng, bs.coordinatesIndex = ss.coordinatesIndex, bs.level = ss.level, bs.anisotropicFilteringLevel = ss.anisotropicFilteringLevel, bs._texture.isReady = !1, ss.wrapU = us.d.CLAMP_ADDRESSMODE, ss.wrapV = us.d.CLAMP_ADDRESSMODE;
        const os = new Zs("pass", 1, null, cs ? us.d.BILINEAR_SAMPLINGMODE : us.d.NEAREST_SAMPLINGMODE, Ks, !1, 0);
        return os.externalTextureSamplerBinding = !0, os.onEffectCreatedObservable.addOnce((ws => {
          ws.executeWhenCompiled((() => {
            os.onApply = function(ws) {
              ws.setTexture("textureSampler", ss)
            };
            const ws = bs.renderTarget;
            ws && (Es.postProcessManager.directRender([os], ws), Ks.unBindFramebuffer(ws), bs.disposeFramebufferObjects(), os.dispose(), bs.getInternalTexture().isReady = !0)
          }))
        })), bs
      },
      ApplyPostProcess: xs,
      ToHalfFloat: Ps.i,
      FromHalfFloat: Ps.b,
      GetTextureDataAsync: qs
    }
  },
  57691: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => qs
    });
    var us = Gs(44511),
      ns = Gs(44614),
      cs = Gs(41119),
      Es = Gs(41092),
      Ks = Gs(44368),
      bs = Gs(44513),
      os = Gs(44535),
      Zs = Gs(41135),
      Us = Gs(44402),
      Ps = Gs(44436),
      xs = Gs(57694);
    let qs = (() => {
        var ss;
        let ws, Ks, Us, qs, ks, Ms, ls, Cs, ms, gs, rs, Ds, ys, Fs, zs, Os, Is = [],
          es = [],
          Bs = [],
          Hs = [],
          Ts = [],
          hs = [],
          Ss = [],
          ts = [],
          Rs = [],
          Ws = [],
          Vs = [],
          Ls = [],
          ps = [],
          vs = [],
          Ys = [],
          as = [],
          fs = [],
          Ns = [],
          Xs = [],
          As = [],
          ds = [],
          is = [],
          sw = [],
          ww = [],
          Gw = [],
          uw = [],
          nw = [],
          Ew = [],
          Jw = [];
        return ss = class {
          static get ForceGLSL() {
            return xs.e.ForceGLSL
          }
          static set ForceGLSL(ss) {
            xs.e.ForceGLSL = ss
          }
          static RegisterShaderCodeProcessing(ss, ws) {
            xs.e.RegisterShaderCodeProcessing(ss, ws)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(ss) {
            this._effectWrapper.name = ss
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(ss) {
            this._effectWrapper.alphaMode = ss
          }
          get samples() {
            return this._samples
          }
          set samples(ss) {
            this._samples = Math.min(ss, this._engine.getCaps().maxMSAASamples), this._textures.forEach((ss => {
              ss.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(ss) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), ss && (this._onActivateObserver = this.onActivateObservable.add(ss))
          }
          set onSizeChanged(ss) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(ss)
          }
          set onApply(ss) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(ss)
          }
          set onBeforeRender(ss) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ss)
          }
          set onAfterRender(ss) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ss)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(ss) {
            this._forcedOutputTexture = ss
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.pws
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.Hus(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(ws, Gs, Ks, bs, os, Zs) {
            let Us = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              Ps = arguments.length > 7 ? arguments[7] : void 0,
              qs = arguments.length > 8 ? arguments[8] : void 0,
              ks = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Ms = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              ls = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Cs = arguments.length > 12 ? arguments[12] : void 0,
              ms = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              gs = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              rs = arguments.length > 15 ? arguments[15] : void 0,
              Ds = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, us.g)(this, Is), null), this.uniqueId = (0, us.g)(this, es, void 0), this.width = ((0, us.g)(this, Bs), (0, us.g)(this, Hs, -1)), this.height = ((0, us.g)(this, Ts), (0, us.g)(this, hs, -1)), this.nodeMaterialSource = ((0, us.g)(this, Ss), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, us.g)(this, ts, void 0), this.clearColor = ((0, us.g)(this, Rs), (0, us.g)(this, Ws, void 0)), this.autoClear = ((0, us.g)(this, Vs), (0, us.g)(this, Ls, !0)), this.forceAutoClearInAlphaMode = ((0, us.g)(this, ps), (0, us.g)(this, vs, !1)), this.alphaConstants = ((0, us.g)(this, Ys), (0, us.g)(this, as, void 0)), this.animations = ((0, us.g)(this, fs), []), this.enablePixelPerfectMode = (0, us.g)(this, Ns, !1), this.forceFullscreenViewport = ((0, us.g)(this, Xs), (0, us.g)(this, As, !0)), this.inspectableCustomProperties = (0, us.g)(this, ds), this.scaleMode = (0, us.g)(this, is, 1), this.alwaysForcePOT = ((0, us.g)(this, sw), (0, us.g)(this, ww, !1)), this._samples = ((0, us.g)(this, Gw), (0, us.g)(this, uw, 1)), this.adaptScaleToCurrentViewport = ((0, us.g)(this, nw), (0, us.g)(this, Ew, !1)), this.doNotSerialize = ((0, us.g)(this, Jw), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new ns.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Es.m(1, 1), this._texelSize = Es.m.Zero(), this.onActivateObservable = new cs.b, this.onSizeChangedObservable = new cs.b, this.onApplyObservable = new cs.b, this.onBeforeRenderObservable = new cs.b, this.onAfterRenderObservable = new cs.b, this.VY = new cs.b, Qs();
            let ys, Fs = 1,
              zs = null;
            if (Ks && !Array.isArray(Ks)) {
              const ss = Ks;
              Ks = ss.uniforms ?? null, bs = ss.samplers ?? null, Fs = ss.size ?? 1, Zs = ss.camera ?? null, Us = ss.samplingMode ?? 1, Ps = ss.engine, qs = ss.reusable, ks = Array.isArray(ss.defines) ? ss.defines.join("\n") : ss.defines ?? null, Ms = ss.textureType ?? 0, ls = ss.vertexUrl ?? "postprocess", Cs = ss.indexParameters, ms = ss.blockCompilation ?? !1, gs = ss.textureFormat ?? 5, rs = ss.shaderLanguage ?? 0, zs = ss.uniformBuffers ?? null, Ds = ss.extraInitializations, ys = ss.effectWrapper
            } else os && (Fs = "number" === typeof os ? os : {
              width: os.width,
              height: os.height
            });
            if (this._useExistingThinPostProcess = !!ys, this._effectWrapper = ys ?? new xs.e({
                name: ws,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Gs,
                engine: Ps || Zs?.RY().NP(),
                uniforms: Ks,
                samplers: bs,
                uniformBuffers: zs,
                defines: ks,
                vertexUrl: ls,
                indexParameters: Cs,
                blockCompilation: !0,
                shaderLanguage: rs,
                extraInitializations: void 0
              }), this.name = ws, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Zs ? (this.pws = Zs, this._scene = Zs.RY(), Zs.attachPostProcess(this), this._engine = this._scene.NP(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : Ps && (this._engine = Ps, this._engine.postProcesses.push(this)), this._options = Fs, this.renderTargetSamplingMode = Us || 1, this._reusable = qs || !1, this._textureType = Ms, this._textureFormat = gs, this._shaderLanguage = rs || 0, this._samplers = bs || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Gs, this._vertexUrl = ls, this._parameters = Ks || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = zs || [], this._indexParameters = Cs, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const ws = [];
              this._gatherImports(this._engine.isWebGPU && !ss.ForceGLSL, ws), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(ms, ks, Ds, ws)
            }
          }
          _gatherImports() {
            let ss = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ss.push(Promise.all([Gs.e(730).then((() => Gs(68372)))])) : ss.push(Promise.all([Gs.e(719).then((() => Gs(68220)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          NP() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(ss) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ss, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new ns.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              us = arguments.length > 3 ? arguments[3] : void 0,
              ns = arguments.length > 4 ? arguments[4] : void 0,
              cs = arguments.length > 5 ? arguments[5] : void 0,
              Es = arguments.length > 6 ? arguments[6] : void 0,
              Ks = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ss, ws, Gs, us, ns, cs, Es, Ks), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ss, ws) {
            let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let ns = 0; ns < this._textureCache.length; ns++)
              if (this._textureCache[ns].texture.width === ss.width && this._textureCache[ns].texture.height === ss.height && this._textureCache[ns].postProcessChannel === Gs && this._textureCache[ns].texture._generateDepthBuffer === ws.generateDepthBuffer && this._textureCache[ns].texture.samples === ws.samples) return this._textureCache[ns].texture;
            const us = this._engine.createRenderTargetTexture(ss, ws);
            return this._textureCache.push({
              texture: us,
              postProcessChannel: Gs,
              lastUsedRenderId: -1
            }), us
          }
          _flushTextureCache() {
            const ss = this._renderId;
            for (let ws = this._textureCache.length - 1; ws >= 0; ws--)
              if (ss - this._textureCache[ws].lastUsedRenderId > 100) {
                let ss = !1;
                for (let Gs = 0; Gs < this._textures.length; Gs++)
                  if (this._textures.data[Gs] === this._textureCache[ws].texture) {
                    ss = !0;
                    break
                  } ss || (this._textureCache[ws].texture.dispose(), this._textureCache.splice(ws, 1))
              }
          }
          resize(ss, ws) {
            let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ss, this.height = ws;
            let cs = null;
            if (Gs)
              for (let bs = 0; bs < Gs._postProcesses.length; bs++)
                if (null !== Gs._postProcesses[bs]) {
                  cs = Gs._postProcesses[bs];
                  break
                } const Es = {
                width: this.width,
                height: this.height
              },
              Ks = {
                generateMipMaps: us,
                generateDepthBuffer: ns || cs === this,
                generateStencilBuffer: (ns || cs === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Es, Ks, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Es, Ks, 1)), this._texelSize.Hus(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ss;
            if (this._shareOutputWithPostProcess) ss = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ss = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let ws;
              ss = this.inputTexture;
              for (let Gs = 0; Gs < this._textureCache.length; Gs++)
                if (this._textureCache[Gs].texture === ss) {
                  ws = this._textureCache[Gs];
                  break
                } ws && (ws.lastUsedRenderId = this._renderId)
            }
            return ss
          }
          activate(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Gs = arguments.length > 2 ? arguments[2] : void 0;
            const us = null === ss || void 0 !== ss.cameraRigMode ? ss || this.pws : null,
              ns = us?.RY() ?? ss,
              cs = ns.NP(),
              Es = cs.getCaps().maxTextureSize,
              Ks = (ws ? ws.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              bs = (ws ? ws.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let os = this._options.width || Ks,
              Zs = this._options.height || bs;
            const Us = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let xs = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ss = cs.currentViewport;
                ss && (os *= ss.width, Zs *= ss.height)
              }(Us || this.alwaysForcePOT) && (this._options.width || (os = cs.needPOTTextures ? (0, Ps.e)(os, Es, this.scaleMode) : os), this._options.height || (Zs = cs.needPOTTextures ? (0, Ps.e)(Zs, Es, this.scaleMode) : Zs)), this.width === os && this.height === Zs && (xs = this._getTarget()) || this.resize(os, Zs, us, Us, Gs), this._textures.forEach((ss => {
                ss.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ss, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return xs || (xs = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.Hus(Ks / os, bs / Zs), this._engine.bindFramebuffer(xs, 0, Ks, bs, this.forceFullscreenViewport)) : (this._scaleRatio.Hus(1, 1), this._engine.bindFramebuffer(xs, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(us), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : ns.clearColor, ns._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), xs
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
            let ss;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.NP().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ss = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ss?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let ss = this._textureCache.length - 1; ss >= 0; ss--) this._textureCache[ss].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(ss) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = ss.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(ss) {
            let ws;
            if (ss = ss || this.pws, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (ws = this._parentContainer.postProcesses.indexOf(this), ws > -1 && this._parentContainer.postProcesses.splice(ws, 1), this._parentContainer = null), ws = this._engine.postProcesses.indexOf(this), -1 !== ws && this._engine.postProcesses.splice(ws, 1), this.VY.notifyObservers(), ss) {
              if (ss.detachPostProcess(this), ws = ss._postProcesses.indexOf(this), 0 === ws && ss._postProcesses.length > 0) {
                const ss = this.pws._getFirstPostProcess();
                ss && ss.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ss = os.b.Serialize(this),
              ws = this.getCamera() || this._scene && this._scene.activeCamera;
            return ss.customType = "BABYLON." + this.getClassName(), ss.cameraId = ws ? ws.id : null, ss.reusable = this._reusable, ss.textureType = this._textureType, ss.fragmentUrl = this._fragmentUrl, ss.parameters = this._parameters, ss.samplers = this._samplers, ss.uniformBuffers = this._uniformBuffers, ss.options = this._options, ss.defines = this._postProcessDefines, ss.textureFormat = this._textureFormat, ss.vertexUrl = this._vertexUrl, ss.indexParameters = this._indexParameters, ss
          }
          clone() {
            const ws = this.serialize();
            ws._engine = this._engine, ws.cameraId = null;
            const Gs = ss.Parse(ws, this._scene, "");
            return Gs ? (Gs.onActivateObservable = this.onActivateObservable.clone(), Gs.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Gs.onApplyObservable = this.onApplyObservable.clone(), Gs.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Gs.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Gs._prePassEffectConfiguration = this._prePassEffectConfiguration, Gs) : null
          }
          static Parse(ss, ws, Gs) {
            const us = (0, Zs.b)(ss.customType);
            if (!us || !us._Parse) return null;
            const ns = ws ? ws.getCameraById(ss.cameraId) : null;
            return us._Parse(ss, ns, ws, Gs)
          }
          static _Parse(ws, Gs, us, ns) {
            return os.b.Parse((() => new ss(ws.name, ws.fragmentUrl, ws.parameters, ws.samplers, ws.options, Gs, ws.renderTargetSamplingMode, ws._engine, ws.reusable, ws.defines, ws.textureType, ws.vertexUrl, ws.indexParameters, !1, ws.textureFormat)), ws, us, ns)
          }
        }, (() => {
          const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ws = [(0, bs.P)()], Ks = [(0, bs.P)()], Us = [(0, bs.P)()], qs = [(0, bs.P)()], ks = [(0, bs.P)()], Ms = [(0, bs.t)()], ls = [(0, bs.P)()], Cs = [(0, bs.P)()], ms = [(0, bs.P)()], gs = [(0, bs.P)()], rs = [(0, bs.P)()], Ds = [(0, bs.P)()], ys = [(0, bs.P)()], Fs = [(0, bs.P)()], zs = [(0, bs.P)("samples")], Os = [(0, bs.P)()], (0, us.f)(ss, null, Ks, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name
            },
            metadata: Gs
          }, null, Is), (0, us.f)(ss, null, ms, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaMode" in ss,
              get: ss => ss.alphaMode
            },
            metadata: Gs
          }, null, Is), (0, us.f)(null, null, ws, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ss => "uniqueId" in ss,
              get: ss => ss.uniqueId,
              set: (ss, ws) => {
                ss.uniqueId = ws
              }
            },
            metadata: Gs
          }, es, Bs), (0, us.f)(null, null, Us, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ss => "width" in ss,
              get: ss => ss.width,
              set: (ss, ws) => {
                ss.width = ws
              }
            },
            metadata: Gs
          }, Hs, Ts), (0, us.f)(null, null, qs, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ss => "height" in ss,
              get: ss => ss.height,
              set: (ss, ws) => {
                ss.height = ws
              }
            },
            metadata: Gs
          }, hs, Ss), (0, us.f)(null, null, ks, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "renderTargetSamplingMode" in ss,
              get: ss => ss.renderTargetSamplingMode,
              set: (ss, ws) => {
                ss.renderTargetSamplingMode = ws
              }
            },
            metadata: Gs
          }, ts, Rs), (0, us.f)(null, null, Ms, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "clearColor" in ss,
              get: ss => ss.clearColor,
              set: (ss, ws) => {
                ss.clearColor = ws
              }
            },
            metadata: Gs
          }, Ws, Vs), (0, us.f)(null, null, ls, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoClear" in ss,
              get: ss => ss.autoClear,
              set: (ss, ws) => {
                ss.autoClear = ws
              }
            },
            metadata: Gs
          }, Ls, ps), (0, us.f)(null, null, Cs, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceAutoClearInAlphaMode" in ss,
              get: ss => ss.forceAutoClearInAlphaMode,
              set: (ss, ws) => {
                ss.forceAutoClearInAlphaMode = ws
              }
            },
            metadata: Gs
          }, vs, Ys), (0, us.f)(null, null, gs, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaConstants" in ss,
              get: ss => ss.alphaConstants,
              set: (ss, ws) => {
                ss.alphaConstants = ws
              }
            },
            metadata: Gs
          }, as, fs), (0, us.f)(null, null, rs, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "enablePixelPerfectMode" in ss,
              get: ss => ss.enablePixelPerfectMode,
              set: (ss, ws) => {
                ss.enablePixelPerfectMode = ws
              }
            },
            metadata: Gs
          }, Ns, Xs), (0, us.f)(null, null, Ds, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceFullscreenViewport" in ss,
              get: ss => ss.forceFullscreenViewport,
              set: (ss, ws) => {
                ss.forceFullscreenViewport = ws
              }
            },
            metadata: Gs
          }, As, ds), (0, us.f)(null, null, ys, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "scaleMode" in ss,
              get: ss => ss.scaleMode,
              set: (ss, ws) => {
                ss.scaleMode = ws
              }
            },
            metadata: Gs
          }, is, sw), (0, us.f)(null, null, Fs, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ss => "alwaysForcePOT" in ss,
              get: ss => ss.alwaysForcePOT,
              set: (ss, ws) => {
                ss.alwaysForcePOT = ws
              }
            },
            metadata: Gs
          }, ww, Gw), (0, us.f)(null, null, zs, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ss => "_samples" in ss,
              get: ss => ss._samples,
              set: (ss, ws) => {
                ss._samples = ws
              }
            },
            metadata: Gs
          }, uw, nw), (0, us.f)(null, null, Os, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ss => "adaptScaleToCurrentViewport" in ss,
              get: ss => ss.adaptScaleToCurrentViewport,
              set: (ss, ws) => {
                ss.adaptScaleToCurrentViewport = ws
              }
            },
            metadata: Gs
          }, Ew, Jw), Gs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gs
          })
        })(), ss
      })(),
      ks = !1;

    function Qs() {
      ks || (ks = !0, Us.c.prototype.setTextureFromPostProcess = function(ss, ws, Gs) {
        let us = null;
        ws && (ws._forcedOutputTexture ? us = ws._forcedOutputTexture : ws._textures.data[ws._currentRenderTextureInd] && (us = ws._textures.data[ws._currentRenderTextureInd])), this._bindTexture(ss, us?.texture ?? null, Gs)
      }, Us.c.prototype.setTextureFromPostProcessOutput = function(ss, ws, Gs) {
        this._bindTexture(ss, ws?._outputTexture?.texture ?? null, Gs)
      }, Ks.d.prototype.setTextureFromPostProcess = function(ss, ws) {
        this._engine.setTextureFromPostProcess(this._samplers[ss], ws, ss)
      }, Ks.d.prototype.setTextureFromPostProcessOutput = function(ss, ws) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ss], ws, ss)
      }, (0, Zs.c)("BABYLON.PostProcess", qs))
    }
  },
  57719: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      f: () => cs
    });
    var us = Gs(57694),
      ns = Gs(41116);
    class cs extends us.e {
      _gatherImports(ss, ws) {
        ss ? (this._webGPUReady = !0, ws.push(Promise.all([Gs.e(737).then((() => Gs(68421)))]))) : ws.push(Promise.all([Gs.e(738).then((() => Gs(68423)))])), super._gatherImports(ss, ws)
      }
      constructor(ss) {
        let ws = arguments.length > 2 ? arguments[2] : void 0;
        const Gs = {
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || ns.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: cs.FragmentUrl,
          ...ws
        };
        Gs.engine || (Gs.engine = ns.c.LastCreatedEngine), super(Gs)
      }
    }
    cs.FragmentUrl = "pass";
    class Es extends us.e {
      _gatherImports(ss, ws) {
        ss ? (this._webGPUReady = !0, ws.push(Promise.all([Gs.e(739).then((() => Gs(68430)))]))) : ws.push(Promise.all([Gs.e(740).then((() => Gs(68436)))])), super._gatherImports(ss, ws)
      }
      constructor(ss) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || ns.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Es.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(ss) {
        if (!(ss < 0 || ss > 5)) switch (this._face = ss, this._face) {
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
    Es.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);