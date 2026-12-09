export const id = 677;
export const ids = [677];
export const modules = {
  57985: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => it
    });
    var Lt = ht(41258),
      Rt = ht(41225),
      At = ht(45318),
      bt = ht(44987),
      Ut = ht(44771),
      Gt = ht(42964),
      et = ht(44968),
      kt = ht(44993),
      mt = ht(41239),
      Tt = ht(44734),
      Ot = ht(44943),
      rt = ht(45031);
    class ft {
      get renderList() {
        return this._renderList
      }
      set renderList(tt) {
        this._renderList !== tt && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), tt && (this._unObserveRenderList = (0, mt.g)(tt, this._renderListHasChanged)), this._renderList = tt)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(tt) {
        tt !== this._disableImageProcessing && (this._disableImageProcessing = tt, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(tt) {
        this._disableDepthPrePass = tt, this._renderingManager.disableDepthPrePass = tt
      }
      get name() {
        return this._name
      }
      set name(tt) {
        if (this._name !== tt) {
          if (this._name = tt, this._sceneUBOs)
            for (let tt = 0; tt < this._sceneUBOs.length; ++tt) this._sceneUBOs[tt].name = `Scene ubo #${tt} for ${this.name}`;
          if (this._scene)
            for (let tt = 0; tt < this._renderPassIds.length; ++tt) {
              const pt = this._renderPassIds[tt];
              this._engine._renderPassNames[pt] = `${this._name}#${tt}`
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
      setMaterialForRendering(tt, pt) {
        let ht;
        ht = Array.isArray(tt) ? tt : [tt];
        for (let Lt = 0; Lt < ht.length; ++Lt)
          for (let tt = 0; tt < this.options.numPasses; ++tt) {
            let Rt = ht[Lt];
            ht[Lt].qJ && (Rt = ht[Lt].ckt), Rt.setMaterialForRenderPass(this._renderPassIds[tt], void 0 !== pt ? Array.isArray(pt) ? pt[tt] : pt : void 0)
          }
      }
      _freezeActiveMeshes(tt) {
        this._freezeActiveMeshesCancel = (0, Tt.e)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, tt)
            for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((tt, pt) => {
          this._freezeActiveMeshesCancel = null, pt ? (Gt.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), tt && Gt.c.Error(tt)) : (Gt.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), tt && (Gt.c.Error(tt), tt.stack && Gt.c.Error(tt.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._unFreeze();
        this._isFrozen = !1
      }
      constructor(tt, pt, ht) {
        this._unObserveRenderList = null, this._renderListHasChanged = (tt, pt) => {
          const ht = this._renderList ? this._renderList.length : 0;
          if (0 === pt && ht > 0 || 0 === ht)
            for (const Lt of this._scene.meshes) Lt._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new Lt.c, this.onAfterRenderObservable = new Lt.c, this.onBeforeRenderingManagerRenderObservable = new Lt.c, this.onAfterRenderingManagerRenderObservable = new Lt.c, this.onInitRenderingObservable = new Lt.c, this.onFinishRenderingObservable = new Lt.c, this.onFastPathRenderObservable = new Lt.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Ot.f(256), this._activeBoundingBoxes = new Ot.f(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = tt, this._scene = pt, this._engine = this._scene.Vr(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...ht
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new kt.b(pt), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const tt of this._scene.lights) tt.getTypeID() === rt.b.LIGHTTYPEID_CLUSTERED_CONTAINER && tt.isSupported && tt._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let tt = 0; tt < this.options.numPasses; ++tt) this._engine.releaseRenderPassId(this._renderPassIds[tt]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let tt = 0; tt < this.options.numPasses; ++tt) this._renderPassIds[tt] = this._engine.createRenderPassId(`${this.name}#${tt}`)
      }
      _createSceneUBO(tt, pt) {
        const ht = this._scene.Vr(),
          Lt = new et.e(ht, void 0, pt, tt, void 0, !1);
        return Lt.addUniform("viewProjection", 16), pt && Lt.addUniform("viewProjectionR", 16), Lt.addUniform("view", 16), Lt.addUniform("projection", 16), Lt.addUniform("vEyePosition", 4), Lt.addUniform("inverseProjection", 16), Lt
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const tt = this._engine._currentRenderTarget,
          pt = !(!tt || !tt.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const tt = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${tt} for ${this.name}`, pt)), this._sceneUBOIsMultiview.push(pt)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== pt && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, pt), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = pt);
        const ht = this._sceneUBOs[this._currentSceneUBOIndex++];
        return ht.unbindEffect(), ht
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(tt) {
        this._refreshRate = tt, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(tt, pt) {
        this.prepareRenderList(), this.initRender(tt, pt);
        const ht = this._checkReadiness();
        return this.finishRender(), ht
      }
      prepareRenderList() {
        const tt = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let pt = 0; pt < this._waitingRenderList.length; pt++) {
              const ht = this._waitingRenderList[pt],
                Lt = tt.getMeshById(ht);
              Lt && this.renderList.push(Lt)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const tt = this._scene.meshes;
          for (let pt = 0; pt < tt.length; pt++) {
            const ht = tt[pt];
            this.renderListPredicate(ht) && this.renderList.push(ht)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(tt, pt) {
        const ht = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), ht && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(ht.getViewMatrix(), ht.getProjectionMatrix(!0)), this._scene._activeCamera = ht, this._engine.setViewport(ht.rigParent ? ht.rigParent.viewport : ht.viewport, tt, pt)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const tt = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (tt.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), tt._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== tt.activeCamera && tt.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), tt.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[tt], this.onBeforeRenderObservable.notifyObservers(tt);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(tt);
        else {
          const pt = this._prepareRenderingManager(tt),
            ht = this._scene.getOutlineRenderer?.(),
            Lt = ht?.enabled;
          ht && (ht.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(tt), this._renderingManager.render(this.customRenderFunction, pt, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(tt), ht && (ht.enabled = Lt)
        }
        pt || this.onAfterRenderObservable.notifyObservers(tt), this._engine.currentRenderPassId = ht
      }
      _checkReadiness() {
        const tt = this._scene,
          pt = this._engine.currentRenderPassId;
        let ht = !0;
        tt.getViewMatrix() || tt.updateTransformMatrix();
        const Lt = this.options.numPasses;
        for (let Rt = 0; Rt < Lt && ht; Rt++) {
          const pt = this.renderList ? this.renderList : tt.frameGraph ? tt.meshes : tt.getActiveMeshes().data,
            At = this.renderList || tt.frameGraph ? pt.length : tt.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Rt], this.onBeforeRenderObservable.notifyObservers(Rt);
          let bt = null,
            Ut = At;
          this.getCustomRenderList && (bt = this.getCustomRenderList(Rt, pt, At), bt && (Ut = bt.length)), bt || (bt = pt), this.options.doNotChangeAspectRatio || tt.updateTransformMatrix(!0);
          for (let tt = 0; tt < Ut && ht; ++tt) {
            const pt = bt[tt];
            if (!pt.isEnabled() || pt.isBlocked || !pt.isVisible || !pt.FX) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(pt, this.refreshRate, !0)) {
                ht = !1;
                continue
              }
            } else if (!pt.isReady(!0)) {
              ht = !1;
              continue
            }
            let Lt = pt._edgesRenderer,
              Rt = pt.hasThinInstances;
            if (pt.qJ) {
              const tt = pt.ckt;
              tt.edgesShareWithInstances && tt._edgesRenderer?.isEnabled && (Lt = tt._edgesRenderer, Rt = !0)
            } else pt.Vkt && pt.edgesShareWithInstances && (Rt = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && Lt?.isEnabled && (Lt.isReady(Rt) || (ht = !1))
          }
          if (this.renderParticles && tt.particlesEnabled) {
            const pt = this.particleSystemList || tt.eW;
            for (const tt of pt) tt.isReady() || (ht = !1)
          }
          if (this.renderSprites && tt.spritesEnabled) {
            const pt = this.spriteManagerList || tt.spriteManagers;
            if (pt)
              for (const Lt of pt) tt.activeCamera && 0 === (Lt.layerMask & tt.activeCamera.layerMask) || Lt.isReady && !Lt.isReady() && (ht = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Rt), Lt > 1 && (tt.incrementRenderId(), tt.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = pt, ht
      }
      _prepareRenderingManager() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = this._scene;
        let Lt, Rt, At = null;
        const bt = this.renderList ? this.renderList : ht.frameGraph ? ht.meshes : ht.getActiveMeshes().data,
          Ut = this.renderList || ht.frameGraph ? bt.length : ht.getActiveMeshes().length;
        if (this.getCustomRenderList && (At = this.getCustomRenderList(tt, bt, Ut)), At) Lt = At.length, Rt = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !pt && !this._engine.isWebGPU) return bt;
          this._defaultRenderListPrepared = !0, At = bt, Lt = Ut, Rt = !this.renderList || this.forceLayerMaskCheck
        }
        const Gt = ht.activeCamera,
          et = this.cameraForLOD ?? Gt,
          kt = ht.getBoundingBoxRenderer?.();
        if (ht._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && kt) {
            kt.reset();
            for (let tt = 0; tt < this._activeBoundingBoxes.length; tt++) {
              const pt = this._activeBoundingBoxes.data[tt];
              kt.renderList.push(pt)
            }
          }
          return At
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), kt && kt.reset(), this.renderMeshes) {
          const tt = ht.getRenderId(),
            pt = ht.getFrameId();
          for (let bt = 0; bt < Lt; bt++) {
            const Lt = At[bt];
            if (Lt && !Lt.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(Lt, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!Lt.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let At, bt;
              if (et) {
                const tt = Lt._internalAbstractMeshDataInfo._currentLOD.get(et);
                tt && tt[1] === pt ? At = tt[0] : (At = ht.customLODSelector ? ht.customLODSelector(Lt, et) : Lt.getLOD(et), tt ? (tt[0] = At, tt[1] = pt) : Lt._internalAbstractMeshDataInfo._currentLOD.set(et, [At, pt]))
              } else At = Lt;
              if (!At) continue;
              if (At !== Lt && 0 !== At.billboardMode && At.computeWorldMatrix(), At._preActivateForIntermediateRendering(tt), bt = !(!Rt || !Gt) && 0 === (Lt.layerMask & Gt.layerMask), Lt.isEnabled() && Lt.isVisible && Lt.FX && !bt) {
                if (this._activeMeshes.push(Lt), At._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, At !== Lt && At._activate(tt, !0), this.enableBoundingBoxRendering && kt && kt._preActiveMesh(Lt), Lt._activate(tt, !0) && Lt.FX.length) {
                  Lt.qJ ? Lt._internalAbstractMeshDataInfo._actAsRegularMesh && (At = Lt) : At._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, At._internalAbstractMeshDataInfo._isActiveIntermediate = !0, ht._prepareSkeleton(At);
                  for (let tt = 0; tt < At.FX.length; tt++) {
                    const pt = At.FX[tt];
                    this.enableBoundingBoxRendering && kt && kt._evaluateSubMesh(Lt, pt), this._renderingManager.dispatch(pt, At)
                  }
                }
                Lt._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && kt && pt)
          for (let mt = 0; mt < kt.renderList.length; mt++) {
            const tt = kt.renderList.data[mt];
            this._activeBoundingBoxes.push(tt)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const tt = this.particleSystemList || ht.eW;
          for (let pt = 0; pt < tt.length; pt++) {
            const ht = tt[pt],
              Lt = ht.emitter;
            ht.isStarted() && Lt && (!Lt.position || Lt.isEnabled()) && this._renderingManager.dispatchParticles(ht)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return At
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(tt, pt, ht, Lt)
      }
      setRenderingAutoClearDepthStencil(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(tt, pt, ht, Lt), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const tt = new ft(this.name, this._scene, this.options);
        return this.renderList && (tt.renderList = this.renderList.slice(0)), tt
      }
      dispose() {
        const tt = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          pt = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let ht = 0; ht < pt; ht++) {
          const pt = tt[ht];
          pt && void 0 !== pt.getMaterialForRenderPass(this.renderPassId) && pt.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const ht of this._sceneUBOs) ht.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === ft.REFRESHRATE_RENDER_ONCE && (this.refreshRate = ft.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    ft.REFRESHRATE_RENDER_ONCE = 0, ft.REFRESHRATE_RENDER_ONEVERYFRAME = 1, ft.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Kt = ht(44716);
    class it extends At.d {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(tt) {
        this._objectRenderer.renderListPredicate = tt
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(tt) {
        this._objectRenderer.renderList = tt
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(tt) {
        this._objectRenderer.particleSystemList = tt
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(tt) {
        this._objectRenderer.getCustomRenderList = tt
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(tt) {
        this._objectRenderer.renderParticles = tt
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(tt) {
        this._objectRenderer.renderSprites = tt
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(tt) {
        this._objectRenderer.enableBoundingBoxRendering = tt
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(tt) {
        this._objectRenderer.enableOutlineRendering = tt
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(tt) {
        this._objectRenderer.forceLayerMaskCheck = tt
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(tt) {
        this._objectRenderer.activeCamera = tt
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(tt) {
        this._objectRenderer.cameraForLOD = tt
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(tt) {
        this._objectRenderer.disableImageProcessing = tt
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(tt) {
        this._objectRenderer.customIsReadyFunction = tt
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(tt) {
        this._objectRenderer.customRenderFunction = tt
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(tt) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(tt)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(tt) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(tt)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(tt) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(tt)
      }
      set onClear(tt) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(tt)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(tt) {
        this._objectRenderer._waitingRenderList = tt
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
      setMaterialForRendering(tt, pt) {
        this._objectRenderer.setMaterialForRendering(tt, pt)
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
      set boundingBoxSize(tt) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(tt)) return;
        this._boundingBoxSize = tt;
        const pt = this.bJ();
        pt && pt.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(tt, pt, ht) {
        let bt, Ut, et = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          kt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          mt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Tt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Ot = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : At.d.TRILINEAR_SAMPLINGMODE,
          rt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Kt = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          it = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          qt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          ot = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          It = arguments.length > 13 ? arguments[13] : void 0,
          Qt = arguments.length > 14 ? arguments[14] : void 0,
          Yt = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Bt = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Dt = !0,
          Mt = !1;
        if ("object" === typeof et) {
          const tt = et;
          et = !!tt.generateMipMaps, kt = tt.doNotChangeAspectRatio ?? !0, mt = tt.type ?? 0, Tt = !!tt.isCube, Ot = tt.samplingMode ?? At.d.TRILINEAR_SAMPLINGMODE, rt = tt.generateDepthBuffer ?? !0, Kt = !!tt.generateStencilBuffer, it = !!tt.isMulti, qt = tt.format ?? 5, ot = !!tt.delayAllocation, It = tt.samples, Qt = tt.creationFlags, Yt = !!tt.noColorAttachment, Bt = !!tt.useSRGBBuffer, bt = tt.colorAttachment, Dt = tt.gammaSpace ?? Dt, Ut = tt.existingObjectRenderer, Mt = !!tt.enableClusteredLights
        }
        if (super(null, ht, !et, void 0, Ot, void 0, void 0, void 0, void 0, qt), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new Lt.c, this.onAfterUnbindObservable = new Lt.c, this.onClearObservable = new Lt.c, this.onResizeObservable = new Lt.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Rt.s.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(ht = this.bJ())) return;
        const Ct = this.bJ().Vr();
        this._gammaSpace = Dt, this._coordinatesMode = At.d.PROJECTION_MODE, this.name = tt, this.isRenderTarget = !0, this._initialSizeParameter = pt, this._dontDisposeObjectRenderer = !!Ut, this._processSizeParameter(pt), this._objectRenderer = Ut ?? new ft(tt, ht, {
          numPasses: Tt ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: kt,
          enableClusteredLights: Mt
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const tt = this._scene;
          if (!this._disableEngineStages)
            for (const pt of tt._beforeRenderTargetClearStage) pt.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Ct) : this.skipInitialClear || Ct.clear(this.clearColor ?? tt.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || tt.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const pt of tt._beforeRenderTargetDrawStage) pt.action(this, this._currentFaceIndex, this._currentLayer);
          Ct._debugPushGroup && Ct._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Ct._debugPopGroup && Ct._debugPopGroup(), !this._disableEngineStages)
            for (const pt of this._scene._afterRenderTargetDrawStage) pt.action(this, this._currentFaceIndex, this._currentLayer);
          const tt = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const pt of this._scene._afterRenderTargetPostProcessStage) pt.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = tt), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Ct) : Gt.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Ct) : this.skipInitialClear || Ct.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Ct.onResizeObservable.add((() => {})), this._generateMipMaps = !!et, this._doNotChangeAspectRatio = kt, it || (this._renderTargetOptions = {
          generateMipMaps: et,
          type: mt,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: rt,
          generateStencilBuffer: Kt,
          samples: It,
          creationFlags: Qt,
          noColorAttachment: Yt,
          useSRGBBuffer: Bt,
          colorAttachment: bt,
          label: this.name
        }, this.samplingMode === At.d.NEAREST_SAMPLINGMODE && (this.wrapU = At.d.CLAMP_ADDRESSMODE, this.wrapV = At.d.CLAMP_ADDRESSMODE), ot || (Tt ? (this._renderTarget = ht.Vr().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = At.d.INVCUBIC_MODE, this._textureMatrix = Rt.c.Identity()) : this._renderTarget = ht.Vr().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== It && (this.samples = It)))
      }
      createDepthStencilTexture() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          At = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(tt, pt, ht, Lt, Rt, At)
      }
      _processSizeParameter(tt) {
        if (tt.ratio) {
          this._sizeRatio = tt.ratio;
          const pt = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(pt.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(pt.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = tt
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(tt) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(tt))
      }
      addPostProcess(tt) {
        if (!this._postProcessManager) {
          const tt = this.bJ();
          if (!tt) return;
          this._postProcessManager = new bt.c(tt), this._postProcesses = new Array
        }
        this._postProcesses.push(tt), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (tt)
            for (const tt of this._postProcesses) tt.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(tt) {
        if (!this._postProcesses) return;
        const pt = this._postProcesses.indexOf(tt); - 1 !== pt && (this._postProcesses.splice(pt, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(tt) {
        this._objectRenderer.refreshRate = tt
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
        const tt = this._size.layers;
        if (tt) return tt;
        const pt = this._size.depth;
        return pt || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(tt) {
        const pt = Math.max(1, this.getRenderSize() * tt);
        this.resize(pt)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(tt) {
        const pt = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const ht = this.bJ();
        ht && (this._processSizeParameter(tt), this._renderTarget = pt ? ht.Vr().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : ht.Vr().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(tt, pt)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => ht(57996))).then((tt => this._dumpTools = tt))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const tt = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), tt
      }
      _render() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = this.bJ();
        if (!ht) return;
        void 0 !== this.useCameraPostProcesses && (tt = this.useCameraPostProcesses);
        const Lt = ht.Vr();
        if (Lt._debugPushGroup && Lt._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Rt = 0; Rt < 6; Rt++) this._renderToTarget(Rt, tt, pt), ht.incrementRenderId(), ht.resetCachedMaterial();
          else this._renderToTarget(0, tt, pt);
        else
          for (let Rt = 0; Rt < this.getRenderLayers(); Rt++) this._renderToTarget(0, tt, pt, Rt), ht.incrementRenderId(), ht.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), Lt._debugPopGroup && Lt._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(tt, pt) {
        const ht = tt * pt,
          Lt = (0, Ut.o)(ht + 16384 / (128 + ht));
        return Math.min((0, Ut.d)(tt), Lt)
      }
      _bindFrameBuffer() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ht = this.bJ();
        if (!ht) return;
        const Lt = ht.Vr();
        this._renderTarget && Lt.bindFramebuffer(this._renderTarget, this.isCube ? tt : void 0, void 0, void 0, this.ignoreCameraViewport, 0, pt)
      }
      _unbindFrameBuffer(tt, pt) {
        this._renderTarget && tt.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(pt)
        }))
      }
      _prepareFrame(tt, pt, ht, Lt) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(pt, ht) : Lt && tt.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(pt, ht)
      }
      _renderToTarget(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Rt = this.bJ();
        if (!Rt) return;
        const At = Rt.Vr();
        this._currentFaceIndex = tt, this._currentLayer = Lt, this._currentUseCameraPostProcess = pt, this._currentDumpForDebug = ht, this._prepareFrame(Rt, tt, Lt, pt), this._objectRenderer.render(tt + Lt, !0), this._unbindFrameBuffer(At, tt), this._texture && this.isCube && 5 === tt && At.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(tt, pt, ht, Lt)
      }
      setRenderingAutoClearDepthStencil(tt, pt) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(tt, pt)
      }
      clone() {
        const tt = this.getSize(),
          pt = new it(this.name, tt, this.bJ(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return pt.hasAlpha = this.hasAlpha, pt.level = this.level, pt.coordinatesMode = this.coordinatesMode, this.renderList && (pt.renderList = this.renderList.slice(0)), pt
      }
      serialize() {
        if (!this.name) return null;
        const tt = super.serialize();
        if (tt.renderTargetSize = this.getRenderSize(), tt.renderList = [], this.renderList)
          for (let pt = 0; pt < this.renderList.length; pt++) tt.renderList.push(this.renderList[pt].id);
        return tt
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.bJ().Vr().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const tt = this.bJ();
        if (!tt) return;
        let pt = tt.customRenderTargets.indexOf(this);
        pt >= 0 && tt.customRenderTargets.splice(pt, 1);
        for (const ht of tt.cameras) pt = ht.customRenderTargets.indexOf(this), pt >= 0 && ht.customRenderTargets.splice(pt, 1);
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
    it.REFRESHRATE_RENDER_ONCE = ft.REFRESHRATE_RENDER_ONCE, it.REFRESHRATE_RENDER_ONEVERYFRAME = ft.REFRESHRATE_RENDER_ONEVERYFRAME, it.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = ft.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(it.prototype, "noPrePassRenderer") || Object.defineProperty(it.prototype, "noPrePassRenderer", (0, Kt.g)("RenderTargetTexture", "noPrePassRenderer"))
  },
  57978: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et,
      g: () => kt
    });
    var Lt = ht(44980),
      Rt = ht(42300),
      At = ht(41258),
      bt = ht(44692),
      Ut = ht(45161);
    const Gt = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class et {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gt;
        this._fullscreenViewport = new Rt.c(0, 0, 1, 1);
        const ht = pt.positions ?? Gt.positions,
          At = pt.indices ?? Gt.indices;
        this.engine = tt, this._vertexBuffers = {
          [Lt.l.PositionKind]: new Lt.l(tt, ht, Lt.l.PositionKind, !1, !1, 2)
        }, this._indexBuffer = tt.createIndexBuffer(At), this._indexBufferLength = At.length, this._onContextRestoredObserver = tt.Hr.add((() => {
          this._indexBuffer = tt.createIndexBuffer(At);
          for (const tt in this._vertexBuffers) {
            this._vertexBuffers[tt]._rebuild()
          }
        }))
      }
      setViewport() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(tt)
      }
      bindBuffers(tt) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, tt)
      }
      applyEffectWrapper(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = pt, this.engine.stencilState.stencilTest = ht, this.engine.enableEffect(tt.drawWrapper), this.bindBuffers(tt.effect), tt.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(tt) {
        return void 0 !== tt.renderTarget
      }
      render(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!tt.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const ht = null === pt ? null : this._isRenderTargetTexture(pt) ? pt.renderTarget : pt;
        ht && this.engine.bindFramebuffer(ht), this.applyEffectWrapper(tt), this.draw(), ht && this.engine.unBindFramebuffer(ht), this.restoreStates()
      }
      dispose() {
        const tt = this._vertexBuffers[Lt.l.PositionKind];
        tt && (tt.dispose(), delete this._vertexBuffers[Lt.l.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.Hr.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class kt {
      static RegisterShaderCodeProcessing(tt, pt) {
        pt ? kt._CustomShaderCodeProcessing[tt ?? ""] = pt : delete kt._CustomShaderCodeProcessing[tt ?? ""]
      }
      static _GetShaderCodeProcessing(tt) {
        return kt._CustomShaderCodeProcessing[tt] ?? kt._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(tt) {
        this.options.name = tt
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
      set effect(tt) {
        this._drawWrapper.effect = tt
      }
      constructor(tt) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new At.c(void 0, !0), this.onApplyObservable = new At.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...tt,
          name: tt.name || "effectWrapper",
          engine: tt.engine,
          uniforms: tt.uniforms || tt.uniformNames || [],
          uniformNames: void 0,
          samplers: tt.samplers || tt.samplerNames || [],
          samplerNames: void 0,
          attributeNames: tt.attributeNames || ["position"],
          uniformBuffers: tt.uniformBuffers || [],
          defines: tt.defines || "",
          useShaderStore: tt.useShaderStore || !1,
          vertexUrl: tt.vertexUrl || tt.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: tt.fragmentShader || "pass",
          indexParameters: tt.indexParameters,
          blockCompilation: tt.blockCompilation || !1,
          shaderLanguage: tt.shaderLanguage || 0,
          onCompiled: tt.onCompiled || void 0,
          extraInitializations: tt.extraInitializations || void 0,
          extraInitializationsAsync: tt.extraInitializationsAsync || void 0,
          useAsPostProcess: tt.useAsPostProcess ?? !1,
          allowEmptySourceTexture: tt.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), tt.vertexUrl || tt.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.Hr.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Ut.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const pt = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, pt, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Lt = arguments.length > 2 ? arguments[2] : void 0,
          Rt = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Rt && this._importPromises.push(...Rt);
        const At = this.options.engine.isWebGPU && !kt.ForceGLSL;
        this._gatherImports(At, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(At && this._webGPUReady ? ht.e(730).then((() => ht(68568))) : ht.e(719).then((() => ht(68414)))), void 0 !== Lt && Lt(At, this._importPromises), At && this._webGPUReady && (this.options.shaderLanguage = 1), tt || this.updateEffect(pt)
      }
      updateEffect() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Lt = arguments.length > 3 ? arguments[3] : void 0,
          Rt = arguments.length > 4 ? arguments[4] : void 0,
          At = arguments.length > 5 ? arguments[5] : void 0,
          Ut = arguments.length > 6 ? arguments[6] : void 0,
          Gt = arguments.length > 7 ? arguments[7] : void 0;
        const et = kt._GetShaderCodeProcessing(this.name);
        if (et?.defineCustomBindings) {
          const Lt = pt?.slice() ?? [];
          Lt.push(...this.options.uniforms);
          const Rt = ht?.slice() ?? [];
          Rt.push(...this.options.samplers), tt = et.defineCustomBindings(this.name, tt, Lt, Rt), pt = Lt, ht = Rt
        }
        this.options.defines = tt || "";
        const mt = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let Tt;
        Tt = this.options.extraInitializationsAsync ? async () => {
          await (mt?.()), await this.options.extraInitializationsAsync()
        }: mt, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Ut ?? this._shaderPath.vertex,
          fragment: Gt ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: pt || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: ht || this.options.samplers,
          defines: null !== tt ? tt : "",
          fallbacks: null,
          onCompiled: Rt ?? this.options.onCompiled,
          onError: At ?? null,
          indexParameters: Lt || this.options.indexParameters,
          processCodeAfterIncludes: et?.processCodeAfterIncludes ? (tt, pt) => et.processCodeAfterIncludes(this.name, tt, pt) : null,
          processFinalCode: et?.processFinalCode ? (tt, pt) => et.processFinalCode(this.name, tt, pt) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: Tt
        }, this.options.engine) : this._drawWrapper.effect = new bt.b(this._shaderPath, this.options.attributeNames, pt || this.options.uniforms, ht || this.options.samplerNames, this.options.engine, tt, void 0, Rt || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, Tt), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !tt && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), kt._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.Vr().Hr.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    kt.ForceGLSL = !1, kt._CustomShaderCodeProcessing = {}
  },
  57996: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      Dispose: () => qt,
      DumpData: () => it,
      DumpDataAsync: () => Kt,
      DumpFramebuffer: () => ft,
      DumpTools: () => ot,
      EncodeImageAsync: () => rt,
      RegisterDumpTools: () => Qt
    });
    var Lt = ht(44827),
      Rt = ht(57978),
      At = ht(44928),
      bt = ht(41267),
      Ut = ht(41251),
      Gt = ht(42964),
      et = ht(44890),
      kt = ht(44835);
    let mt = null;
    async function Tt() {
      return mt || (mt = async function() {
        const tt = Ut.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        tt instanceof OffscreenCanvas && Gt.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: pt
        } = await Promise.resolve().then((() => ht(44689)));
        if (!pt.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const Lt = new pt(tt, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Ut.d.Instances.pop(), Ut.d.OnEnginesDisposedObservable.add((tt => {
          Lt && tt !== Lt && !Lt.mF && 0 === Ut.d.Instances.length && qt()
        })), Lt.getCaps().parallelShaderCompile = void 0;
        const At = new Rt.e(Lt),
          {
            passPixelShader: bt
          } = await ht.e(738).then((() => ht(68629))),
          et = new Rt.g({
            engine: Lt,
            name: bt.name,
            fragmentShader: bt.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: tt,
          dumpEngine: {
            engine: Lt,
            renderer: At,
            wrapper: et
          }
        }
      }()), await mt
    }
    let Ot = (() => {
      var tt;
      let pt, ht = [];
      return tt = class {
        static async EncodeImageAsync(tt, pt, ht, Lt, Rt, bt) {
          const Ut = await Tt(),
            Gt = Ut.dumpEngine;
          Gt.engine.setSize(pt, ht, !0);
          const et = Gt.engine.createRawTexture(tt, pt, ht, 5, !1, !Rt, 1);
          return Gt.renderer.setViewport(), Gt.renderer.applyEffectWrapper(Gt.wrapper), Gt.wrapper.effect._bindTexture("textureSampler", et), Gt.renderer.draw(), et.dispose(), await new Promise(((tt, pt) => {
            At.j.ToBlob(Ut.canvas, (ht => {
              ht ? tt(ht) : pt(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), Lt, bt)
          }))
        }
      }, (() => {
        const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [kt.j], (0, Lt.h)(tt, null, pt, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: tt => "EncodeImageAsync" in tt,
            get: tt => tt.EncodeImageAsync
          },
          metadata: Rt
        }, null, ht), Rt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Rt
        }), (0, Lt.l)(tt, ht)
      })(), tt
    })();
    const rt = Ot.EncodeImageAsync;
    async function ft(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        At = arguments.length > 5 ? arguments[5] : void 0,
        bt = arguments.length > 6 ? arguments[6] : void 0;
      const Ut = await ht.readPixels(0, 0, tt, pt);
      it(tt, pt, new Uint8Array(Ut.buffer), Lt, Rt, At, !0, void 0, bt)
    }
    async function Kt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Rt = arguments.length > 4 ? arguments[4] : void 0,
        Ut = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        kt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        mt = arguments.length > 7 ? arguments[7] : void 0;
      if (ht instanceof Float32Array) {
        const tt = new Uint8Array(ht.length);
        let pt = ht.length;
        for (; pt--;) {
          const Lt = ht[pt];
          tt[pt] = Math.round(255 * (0, bt.Clamp)(Lt))
        }
        ht = tt
      }
      const Tt = await Ot.EncodeImageAsync(ht, tt, pt, Lt, Ut, mt);
      void 0 !== Rt && At.j.DownloadBlob(Tt, Rt), Tt.type !== Lt && Gt.c.Warn(`DumpData: The requested mimeType '${Lt}' is not supported. The result has mimeType '${Tt.type}' instead.`);
      const rt = await Tt.arrayBuffer();
      return kt ? rt : `data:${Lt};base64,${(0,et.m)(rt)}`
    }

    function it(tt, pt, ht, Lt) {
      let Rt = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Rt || Lt || (Rt = ""), Kt(tt, pt, ht, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Rt, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((tt => {
        Lt && Lt(tt)
      }))
    }

    function qt() {
      mt && (mt?.then((tt => {
        tt.canvas instanceof HTMLCanvasElement && tt.canvas.remove(), tt.dumpEngine && (tt.dumpEngine.engine.dispose(), tt.dumpEngine.renderer.dispose(), tt.dumpEngine.wrapper.dispose())
      })), mt = null)
    }
    const ot = {
      DumpData: it,
      DumpDataAsync: Kt,
      DumpFramebuffer: ft,
      Dispose: qt
    };
    let It = !1;

    function Qt() {
      if (It) return;
      It = !0;
      At.j.DumpData = it, At.j.DumpDataAsync = Kt, At.j.DumpFramebuffer = ft
    }
  },
  57983: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ot,
      e: () => rt,
      h: () => ft
    });
    var Lt = ht(45318),
      Rt = ht(57985),
      At = ht(44827),
      bt = ht(57969),
      Ut = ht(44854),
      Gt = ht(57991),
      et = ht(44835);
    class kt extends bt.b {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(tt, pt) {
        let ht = arguments.length > 4 ? arguments[4] : void 0;
        const Lt = {
          size: "number" === typeof pt ? pt : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: ht,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...pt
        };
        super(tt, Gt.e.FragmentUrl, {
          effectWrapper: "number" !== typeof pt && pt.effectWrapper ? void 0 : new Gt.e(tt, ht, Lt),
          ...Lt
        })
      }
      static _Parse(tt, pt, ht, Lt) {
        return Ut.d.Parse((() => new kt(tt.name, tt.options, pt, tt.renderTargetSamplingMode, tt._engine, tt.reusable)), tt, ht, Lt)
      }
    }(() => {
      var tt;
      let pt, ht = bt.b,
        Lt = [];
      tt = class extends ht {
        get face() {
          return this._effectWrapper.face
        }
        set face(tt) {
          this._effectWrapper.face = tt
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(tt, pt) {
          let ht = arguments.length > 4 ? arguments[4] : void 0;
          const Rt = {
            size: "number" === typeof pt ? pt : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: ht,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...pt
          };
          super(tt, Gt.e.FragmentUrl, {
            effectWrapper: "number" !== typeof pt && pt.effectWrapper ? void 0 : new Gt.c(tt, ht, Rt),
            ...Rt
          }), (0, At.l)(this, Lt)
        }
        static _Parse(pt, ht, Lt, Rt) {
          return Ut.d.Parse((() => new tt(pt.name, pt.options, ht, pt.renderTargetSamplingMode, pt._engine, pt.reusable)), pt, Lt, Rt)
        }
      }, (() => {
        const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(ht[Symbol.metadata] ?? null) : void 0;
        pt = [(0, et.I)()], (0, At.h)(tt, null, pt, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: tt => "face" in tt,
            get: tt => tt.face
          },
          metadata: Rt
        }, null, Lt), Rt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Rt
        })
      })()
    })();
    var mt = ht(41267),
      Tt = ht(44903);

    function Ot(tt, pt, ht, Lt, Rt, At, Ut, Gt) {
      const et = pt.Vr();
      return pt.isReady = !1, Rt = Rt ?? pt.samplingMode, Lt = Lt ?? pt.type, At = At ?? pt.format, Ut = Ut ?? pt.width, Gt = Gt ?? pt.height, -1 === Lt && (Lt = 0), new Promise((kt => {
        const mt = new bt.b("postprocess", tt, null, null, 1, null, Rt, et, !1, void 0, Lt, void 0, null, !1, At);
        mt.externalTextureSamplerBinding = !0;
        const Tt = et.createRenderTargetTexture({
          width: Ut,
          height: Gt
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: Rt,
          type: Lt,
          format: At
        });
        mt.onEffectCreatedObservable.addOnce((tt => {
          tt.executeWhenCompiled((() => {
            mt.onApply = tt => {
              tt._bindTexture("textureSampler", pt), tt.setFloat2("scale", 1, 1)
            }, ht.postProcessManager.directRender([mt], Tt, !0), et.restoreDefaultFramebuffer(), et._releaseTexture(pt), mt && mt.dispose(), Tt._swapAndDie(pt), pt.type = Lt, pt.format = 5, pt.isReady = !0, kt(pt)
          }))
        }))
      }))
    }
    async function rt(tt, pt, At) {
      let Ut = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        et = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        kt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(tt) {
        if (tt.isReady()) return;
        if (tt.loadingError) throw new Error(tt.errorObject?.message || `Texture ${tt.name} errored while loading.`);
        const pt = tt.onLoadObservable;
        if (pt) return await new Promise((tt => pt.addOnce((() => tt()))));
        const ht = tt._texture?.onLoadedObservable;
        if (ht) return await new Promise((tt => ht.addOnce((() => tt()))));
        throw new Error(`Cannot determine readiness of texture ${tt.name}.`)
      }(tt);
      const Tt = tt.getInternalTexture(),
        Ot = tt.is3D || !!Tt?.is3D,
        {
          width: rt,
          height: ft
        } = tt.getSize(),
        Kt = pt ?? rt,
        it = At ?? ft;
      if (et || Ot || function(tt) {
          switch (tt) {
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
        }(tt.textureFormat) || Kt !== rt || it !== ft) {
        if (tt.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${et?"RTT":"compression"} is not supported.`);
        return await async function(tt, pt, At, Ut, Gt) {
          let et = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const kt = tt.bJ(),
            mt = kt.Vr(),
            Tt = tt.getInternalTexture(),
            Ot = tt.is3D || !!Tt?.is3D;
          let rt;
          if (mt.isWebGPU ? Ot ? await ht.e(734).then((() => ht(68602))) : tt.isCube ? await ht.e(735).then((() => ht(68604))) : await ht.e(736).then((() => ht(68612))) : Ot ? await ht.e(731).then((() => ht(68587))) : tt.isCube ? await ht.e(732).then((() => ht(68594))) : await ht.e(733).then((() => ht(68597))), Ot) rt = new bt.b("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: Lt.d.NEAREST_NEAREST_MIPNEAREST,
            engine: mt,
            shaderLanguage: mt.isWebGPU ? 1 : 0
          });
          else if (tt.isCube) {
            const tt = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            rt = new bt.b("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: Lt.d.NEAREST_NEAREST_MIPNEAREST,
              engine: mt,
              defines: tt[Ut],
              shaderLanguage: mt.isWebGPU ? 1 : 0
            })
          } else rt = new bt.b("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: Lt.d.NEAREST_NEAREST_MIPNEAREST,
            engine: mt,
            shaderLanguage: mt.isWebGPU ? 1 : 0
          });
          await new Promise((tt => {
            rt.onEffectCreatedObservable.addOnce((pt => {
              pt.executeWhenCompiled((() => {
                tt(0)
              }))
            }))
          }));
          const ft = new Rt.e("temp", {
            width: pt,
            height: At
          }, kt, !1);
          rt.onApply = function(pt) {
            pt.setTexture("textureSampler", tt), pt.setFloat("lod", Gt), pt.setInt("gamma", tt.gammaSpace ? 1 : 0), Ot && pt.setFloat("slice", et)
          };
          try {
            if (ft.renderTarget && Tt) {
              const ht = Tt.samplingMode;
              0 !== Gt ? tt.updateSamplingMode(Lt.d.NEAREST_NEAREST_MIPNEAREST) : tt.updateSamplingMode(Lt.d.NEAREST_NEAREST), kt.postProcessManager.directRender([rt], ft.renderTarget, !0), tt.updateSamplingMode(ht);
              const Rt = await mt.readPixels(0, 0, pt, At),
                bt = new Uint8Array(Rt.buffer, Rt.byteOffset, Rt.byteLength);
              return mt.unBindFramebuffer(ft.renderTarget), bt
            }
            throw Error("Render to texture failed.")
          } finally {
            ft.dispose(), rt.dispose()
          }
        }(tt, Kt, it, Ut, Gt, kt)
      }
      let qt = await tt.readPixels(Ut, Gt);
      if (!qt) throw new Error(`Failed to read pixels from texture ${tt.name}.`);
      if (qt instanceof Float32Array) {
        const tt = new Uint8Array(qt.length);
        let pt = qt.length;
        for (; pt--;) {
          const ht = qt[pt];
          tt[pt] = Math.round(255 * (0, mt.Clamp)(ht))
        }
        qt = tt
      }
      const ot = Kt * it,
        It = 4 * ot;
      if (qt.length !== It) {
        const tt = 0 === ot ? 0 : qt.length / ot;
        if (1 === tt || 2 === tt || 3 === tt) {
          const pt = new Uint8Array(It);
          for (let ht = 0, Lt = 0, Rt = 0; ht < ot; ht++, Rt += 4) {
            const ht = qt[Lt++];
            if (1 === tt) {
              pt[Rt] = ht, pt[Rt + 1] = ht, pt[Rt + 2] = ht, pt[Rt + 3] = 255;
              continue
            }
            const At = qt[Lt++];
            2 !== tt ? (pt[Rt] = ht, pt[Rt + 1] = At, pt[Rt + 2] = qt[Lt++], pt[Rt + 3] = 255) : (pt[Rt] = ht, pt[Rt + 1] = At, pt[Rt + 2] = 0, pt[Rt + 3] = 255)
          }
          return pt
        }
      }
      return qt
    }
    const ft = {
      CreateResizedCopy: function(tt, pt, ht) {
        let At = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const bt = tt.bJ(),
          Ut = bt.Vr(),
          Gt = new Rt.e("resized" + tt.name, {
            width: pt,
            height: ht
          }, bt, !tt.noMipmap, !0, tt._texture.type, !1, tt.samplingMode, !1);
        Gt.wrapU = tt.wrapU, Gt.wrapV = tt.wrapV, Gt.uOffset = tt.uOffset, Gt.vOffset = tt.vOffset, Gt.uScale = tt.uScale, Gt.vScale = tt.vScale, Gt.uAng = tt.uAng, Gt.vAng = tt.vAng, Gt.wAng = tt.wAng, Gt.coordinatesIndex = tt.coordinatesIndex, Gt.level = tt.level, Gt.anisotropicFilteringLevel = tt.anisotropicFilteringLevel, Gt._texture.isReady = !1, tt.wrapU = Lt.d.CLAMP_ADDRESSMODE, tt.wrapV = Lt.d.CLAMP_ADDRESSMODE;
        const et = new kt("pass", 1, null, At ? Lt.d.BILINEAR_SAMPLINGMODE : Lt.d.NEAREST_SAMPLINGMODE, Ut, !1, 0);
        return et.externalTextureSamplerBinding = !0, et.onEffectCreatedObservable.addOnce((pt => {
          pt.executeWhenCompiled((() => {
            et.onApply = function(pt) {
              pt.setTexture("textureSampler", tt)
            };
            const pt = Gt.renderTarget;
            pt && (bt.postProcessManager.directRender([et], pt), Ut.unBindFramebuffer(pt), Gt.disposeFramebufferObjects(), et.dispose(), Gt.getInternalTexture().isReady = !0)
          }))
        })), Gt
      },
      ApplyPostProcess: Ot,
      ToHalfFloat: Tt.h,
      FromHalfFloat: Tt.c,
      GetTextureDataAsync: rt
    }
  },
  57969: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => rt
    });
    var Lt = ht(44827),
      Rt = ht(44943),
      At = ht(41258),
      bt = ht(41225),
      Ut = ht(44692),
      Gt = ht(44835),
      et = ht(44854),
      kt = ht(41278),
      mt = ht(44738),
      Tt = ht(44771),
      Ot = ht(57978);
    let rt = (() => {
        var tt;
        let pt, Ut, mt, rt, ft, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt, Ct, jt, lt = [],
          Xt = [],
          st = [],
          dt = [],
          Wt = [],
          ut = [],
          Pt = [],
          gt = [],
          Ft = [],
          nt = [],
          vt = [],
          Zt = [],
          yt = [],
          Nt = [],
          wt = [],
          xt = [],
          Ht = [],
          Vt = [],
          ct = [],
          zt = [],
          Et = [],
          St = [],
          Jt = [],
          tp = [],
          pp = [],
          hp = [],
          Lp = [],
          Rp = [],
          Ap = [];
        return tt = class {
          static get ForceGLSL() {
            return Ot.g.ForceGLSL
          }
          static set ForceGLSL(tt) {
            Ot.g.ForceGLSL = tt
          }
          static RegisterShaderCodeProcessing(tt, pt) {
            Ot.g.RegisterShaderCodeProcessing(tt, pt)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(tt) {
            this._effectWrapper.name = tt
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(tt) {
            this._effectWrapper.alphaMode = tt
          }
          get samples() {
            return this._samples
          }
          set samples(tt) {
            this._samples = Math.min(tt, this._engine.getCaps().maxMSAASamples), this._textures.forEach((tt => {
              tt.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(tt) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), tt && (this._onActivateObserver = this.onActivateObservable.add(tt))
          }
          set onSizeChanged(tt) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(tt)
          }
          set onApply(tt) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(tt)
          }
          set onBeforeRender(tt) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(tt)
          }
          set onAfterRender(tt) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(tt)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(tt) {
            this._forcedOutputTexture = tt
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.ypt
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.MLt(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(pt, ht, Ut, Gt, et, kt) {
            let mt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              Tt = arguments.length > 7 ? arguments[7] : void 0,
              rt = arguments.length > 8 ? arguments[8] : void 0,
              ft = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              it = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              qt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              ot = arguments.length > 12 ? arguments[12] : void 0,
              It = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Qt = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Yt = arguments.length > 15 ? arguments[15] : void 0,
              Bt = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Lt.l)(this, lt), null), this.uniqueId = (0, Lt.l)(this, Xt, void 0), this.width = ((0, Lt.l)(this, st), (0, Lt.l)(this, dt, -1)), this.height = ((0, Lt.l)(this, Wt), (0, Lt.l)(this, ut, -1)), this.nodeMaterialSource = ((0, Lt.l)(this, Pt), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Lt.l)(this, gt, void 0), this.clearColor = ((0, Lt.l)(this, Ft), (0, Lt.l)(this, nt, void 0)), this.autoClear = ((0, Lt.l)(this, vt), (0, Lt.l)(this, Zt, !0)), this.forceAutoClearInAlphaMode = ((0, Lt.l)(this, yt), (0, Lt.l)(this, Nt, !1)), this.alphaConstants = ((0, Lt.l)(this, wt), (0, Lt.l)(this, xt, void 0)), this.animations = ((0, Lt.l)(this, Ht), []), this.enablePixelPerfectMode = (0, Lt.l)(this, Vt, !1), this.forceFullscreenViewport = ((0, Lt.l)(this, ct), (0, Lt.l)(this, zt, !0)), this.inspectableCustomProperties = (0, Lt.l)(this, Et), this.scaleMode = (0, Lt.l)(this, St, 1), this.alwaysForcePOT = ((0, Lt.l)(this, Jt), (0, Lt.l)(this, tp, !1)), this._samples = ((0, Lt.l)(this, pp), (0, Lt.l)(this, hp, 1)), this.adaptScaleToCurrentViewport = ((0, Lt.l)(this, Lp), (0, Lt.l)(this, Rp, !1)), this.doNotSerialize = ((0, Lt.l)(this, Ap), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Rt.f(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new bt.p(1, 1), this._texelSize = bt.p.Zero(), this.onActivateObservable = new At.c, this.onSizeChangedObservable = new At.c, this.onApplyObservable = new At.c, this.onBeforeRenderObservable = new At.c, this.onAfterRenderObservable = new At.c, this.iJ = new At.c, Kt();
            let Dt, Mt = 1,
              Ct = null;
            if (Ut && !Array.isArray(Ut)) {
              const tt = Ut;
              Ut = tt.uniforms ?? null, Gt = tt.samplers ?? null, Mt = tt.size ?? 1, kt = tt.camera ?? null, mt = tt.samplingMode ?? 1, Tt = tt.engine, rt = tt.reusable, ft = Array.isArray(tt.defines) ? tt.defines.join("\n") : tt.defines ?? null, it = tt.textureType ?? 0, qt = tt.vertexUrl ?? "postprocess", ot = tt.indexParameters, It = tt.blockCompilation ?? !1, Qt = tt.textureFormat ?? 5, Yt = tt.shaderLanguage ?? 0, Ct = tt.uniformBuffers ?? null, Bt = tt.extraInitializations, Dt = tt.effectWrapper
            } else et && (Mt = "number" === typeof et ? et : {
              width: et.width,
              height: et.height
            });
            if (this._useExistingThinPostProcess = !!Dt, this._effectWrapper = Dt ?? new Ot.g({
                name: pt,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: ht,
                engine: Tt || kt?.bJ().Vr(),
                uniforms: Ut,
                samplers: Gt,
                uniformBuffers: Ct,
                defines: ft,
                vertexUrl: qt,
                indexParameters: ot,
                blockCompilation: !0,
                shaderLanguage: Yt,
                extraInitializations: void 0
              }), this.name = pt, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != kt ? (this.ypt = kt, this._scene = kt.bJ(), kt.attachPostProcess(this), this._engine = this._scene.Vr(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : Tt && (this._engine = Tt, this._engine.postProcesses.push(this)), this._options = Mt, this.renderTargetSamplingMode = mt || 1, this._reusable = rt || !1, this._textureType = it, this._textureFormat = Qt, this._shaderLanguage = Yt || 0, this._samplers = Gt || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = ht, this._vertexUrl = qt, this._parameters = Ut || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Ct || [], this._indexParameters = ot, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const pt = [];
              this._gatherImports(this._engine.isWebGPU && !tt.ForceGLSL, pt), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(It, ft, Bt, pt)
            }
          }
          _gatherImports() {
            let tt = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? tt.push(Promise.all([ht.e(730).then((() => ht(68568)))])) : tt.push(Promise.all([ht.e(719).then((() => ht(68414)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          Vr() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(tt) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = tt, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Rt.f(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Lt = arguments.length > 3 ? arguments[3] : void 0,
              Rt = arguments.length > 4 ? arguments[4] : void 0,
              At = arguments.length > 5 ? arguments[5] : void 0,
              bt = arguments.length > 6 ? arguments[6] : void 0,
              Ut = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(tt, pt, ht, Lt, Rt, At, bt, Ut), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(tt, pt) {
            let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Rt = 0; Rt < this._textureCache.length; Rt++)
              if (this._textureCache[Rt].texture.width === tt.width && this._textureCache[Rt].texture.height === tt.height && this._textureCache[Rt].postProcessChannel === ht && this._textureCache[Rt].texture._generateDepthBuffer === pt.generateDepthBuffer && this._textureCache[Rt].texture.samples === pt.samples) return this._textureCache[Rt].texture;
            const Lt = this._engine.createRenderTargetTexture(tt, pt);
            return this._textureCache.push({
              texture: Lt,
              postProcessChannel: ht,
              lastUsedRenderId: -1
            }), Lt
          }
          _flushTextureCache() {
            const tt = this._renderId;
            for (let pt = this._textureCache.length - 1; pt >= 0; pt--)
              if (tt - this._textureCache[pt].lastUsedRenderId > 100) {
                let tt = !1;
                for (let ht = 0; ht < this._textures.length; ht++)
                  if (this._textures.data[ht] === this._textureCache[pt].texture) {
                    tt = !0;
                    break
                  } tt || (this._textureCache[pt].texture.dispose(), this._textureCache.splice(pt, 1))
              }
          }
          resize(tt, pt) {
            let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = tt, this.height = pt;
            let At = null;
            if (ht)
              for (let Gt = 0; Gt < ht._postProcesses.length; Gt++)
                if (null !== ht._postProcesses[Gt]) {
                  At = ht._postProcesses[Gt];
                  break
                } const bt = {
                width: this.width,
                height: this.height
              },
              Ut = {
                generateMipMaps: Lt,
                generateDepthBuffer: Rt || At === this,
                generateStencilBuffer: (Rt || At === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(bt, Ut, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(bt, Ut, 1)), this._texelSize.MLt(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let tt;
            if (this._shareOutputWithPostProcess) tt = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) tt = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let pt;
              tt = this.inputTexture;
              for (let ht = 0; ht < this._textureCache.length; ht++)
                if (this._textureCache[ht].texture === tt) {
                  pt = this._textureCache[ht];
                  break
                } pt && (pt.lastUsedRenderId = this._renderId)
            }
            return tt
          }
          activate(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              ht = arguments.length > 2 ? arguments[2] : void 0;
            const Lt = null === tt || void 0 !== tt.cameraRigMode ? tt || this.ypt : null,
              Rt = Lt?.bJ() ?? tt,
              At = Rt.Vr(),
              bt = At.getCaps().maxTextureSize,
              Ut = (pt ? pt.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Gt = (pt ? pt.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let et = this._options.width || Ut,
              kt = this._options.height || Gt;
            const mt = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Ot = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const tt = At.currentViewport;
                tt && (et *= tt.width, kt *= tt.height)
              }(mt || this.alwaysForcePOT) && (this._options.width || (et = At.needPOTTextures ? (0, Tt.f)(et, bt, this.scaleMode) : et), this._options.height || (kt = At.needPOTTextures ? (0, Tt.f)(kt, bt, this.scaleMode) : kt)), this.width === et && this.height === kt && (Ot = this._getTarget()) || this.resize(et, kt, Lt, mt, ht), this._textures.forEach((tt => {
                tt.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(tt, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Ot || (Ot = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.MLt(Ut / et, Gt / kt), this._engine.bindFramebuffer(Ot, 0, Ut, Gt, this.forceFullscreenViewport)) : (this._scaleRatio.MLt(1, 1), this._engine.bindFramebuffer(Ot, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Lt), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Rt.clearColor, Rt._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Ot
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
            let tt;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.Vr().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), tt = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", tt?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let tt = this._textureCache.length - 1; tt >= 0; tt--) this._textureCache[tt].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(tt) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = tt.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(tt) {
            let pt;
            if (tt = tt || this.ypt, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (pt = this._parentContainer.postProcesses.indexOf(this), pt > -1 && this._parentContainer.postProcesses.splice(pt, 1), this._parentContainer = null), pt = this._engine.postProcesses.indexOf(this), -1 !== pt && this._engine.postProcesses.splice(pt, 1), this.iJ.notifyObservers(), tt) {
              if (tt.detachPostProcess(this), pt = tt._postProcesses.indexOf(this), 0 === pt && tt._postProcesses.length > 0) {
                const tt = this.ypt._getFirstPostProcess();
                tt && tt.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const tt = et.d.Serialize(this),
              pt = this.getCamera() || this._scene && this._scene.activeCamera;
            return tt.customType = "BABYLON." + this.getClassName(), tt.cameraId = pt ? pt.id : null, tt.reusable = this._reusable, tt.textureType = this._textureType, tt.fragmentUrl = this._fragmentUrl, tt.parameters = this._parameters, tt.samplers = this._samplers, tt.uniformBuffers = this._uniformBuffers, tt.options = this._options, tt.defines = this._postProcessDefines, tt.textureFormat = this._textureFormat, tt.vertexUrl = this._vertexUrl, tt.indexParameters = this._indexParameters, tt
          }
          clone() {
            const pt = this.serialize();
            pt._engine = this._engine, pt.cameraId = null;
            const ht = tt.Parse(pt, this._scene, "");
            return ht ? (ht.onActivateObservable = this.onActivateObservable.clone(), ht.onSizeChangedObservable = this.onSizeChangedObservable.clone(), ht.onApplyObservable = this.onApplyObservable.clone(), ht.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), ht.onAfterRenderObservable = this.onAfterRenderObservable.clone(), ht._prePassEffectConfiguration = this._prePassEffectConfiguration, ht) : null
          }
          static Parse(tt, pt, ht) {
            const Lt = (0, kt.d)(tt.customType);
            if (!Lt || !Lt._Parse) return null;
            const Rt = pt ? pt.getCameraById(tt.cameraId) : null;
            return Lt._Parse(tt, Rt, pt, ht)
          }
          static _Parse(pt, ht, Lt, Rt) {
            return et.d.Parse((() => new tt(pt.name, pt.fragmentUrl, pt.parameters, pt.samplers, pt.options, ht, pt.renderTargetSamplingMode, pt._engine, pt.reusable, pt.defines, pt.textureType, pt.vertexUrl, pt.indexParameters, !1, pt.textureFormat)), pt, Lt, Rt)
          }
        }, (() => {
          const ht = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pt = [(0, Gt.I)()], Ut = [(0, Gt.I)()], mt = [(0, Gt.I)()], rt = [(0, Gt.I)()], ft = [(0, Gt.I)()], it = [(0, Gt.n)()], qt = [(0, Gt.I)()], ot = [(0, Gt.I)()], It = [(0, Gt.I)()], Qt = [(0, Gt.I)()], Yt = [(0, Gt.I)()], Bt = [(0, Gt.I)()], Dt = [(0, Gt.I)()], Mt = [(0, Gt.I)()], Ct = [(0, Gt.I)("samples")], jt = [(0, Gt.I)()], (0, Lt.h)(tt, null, Ut, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: tt => "name" in tt,
              get: tt => tt.name
            },
            metadata: ht
          }, null, lt), (0, Lt.h)(tt, null, It, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "alphaMode" in tt,
              get: tt => tt.alphaMode
            },
            metadata: ht
          }, null, lt), (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: tt => "uniqueId" in tt,
              get: tt => tt.uniqueId,
              set: (tt, pt) => {
                tt.uniqueId = pt
              }
            },
            metadata: ht
          }, Xt, st), (0, Lt.h)(null, null, mt, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: tt => "width" in tt,
              get: tt => tt.width,
              set: (tt, pt) => {
                tt.width = pt
              }
            },
            metadata: ht
          }, dt, Wt), (0, Lt.h)(null, null, rt, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: tt => "height" in tt,
              get: tt => tt.height,
              set: (tt, pt) => {
                tt.height = pt
              }
            },
            metadata: ht
          }, ut, Pt), (0, Lt.h)(null, null, ft, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "renderTargetSamplingMode" in tt,
              get: tt => tt.renderTargetSamplingMode,
              set: (tt, pt) => {
                tt.renderTargetSamplingMode = pt
              }
            },
            metadata: ht
          }, gt, Ft), (0, Lt.h)(null, null, it, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "clearColor" in tt,
              get: tt => tt.clearColor,
              set: (tt, pt) => {
                tt.clearColor = pt
              }
            },
            metadata: ht
          }, nt, vt), (0, Lt.h)(null, null, qt, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: tt => "autoClear" in tt,
              get: tt => tt.autoClear,
              set: (tt, pt) => {
                tt.autoClear = pt
              }
            },
            metadata: ht
          }, Zt, yt), (0, Lt.h)(null, null, ot, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "forceAutoClearInAlphaMode" in tt,
              get: tt => tt.forceAutoClearInAlphaMode,
              set: (tt, pt) => {
                tt.forceAutoClearInAlphaMode = pt
              }
            },
            metadata: ht
          }, Nt, wt), (0, Lt.h)(null, null, Qt, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: tt => "alphaConstants" in tt,
              get: tt => tt.alphaConstants,
              set: (tt, pt) => {
                tt.alphaConstants = pt
              }
            },
            metadata: ht
          }, xt, Ht), (0, Lt.h)(null, null, Yt, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "enablePixelPerfectMode" in tt,
              get: tt => tt.enablePixelPerfectMode,
              set: (tt, pt) => {
                tt.enablePixelPerfectMode = pt
              }
            },
            metadata: ht
          }, Vt, ct), (0, Lt.h)(null, null, Bt, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: tt => "forceFullscreenViewport" in tt,
              get: tt => tt.forceFullscreenViewport,
              set: (tt, pt) => {
                tt.forceFullscreenViewport = pt
              }
            },
            metadata: ht
          }, zt, Et), (0, Lt.h)(null, null, Dt, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "scaleMode" in tt,
              get: tt => tt.scaleMode,
              set: (tt, pt) => {
                tt.scaleMode = pt
              }
            },
            metadata: ht
          }, St, Jt), (0, Lt.h)(null, null, Mt, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: tt => "alwaysForcePOT" in tt,
              get: tt => tt.alwaysForcePOT,
              set: (tt, pt) => {
                tt.alwaysForcePOT = pt
              }
            },
            metadata: ht
          }, tp, pp), (0, Lt.h)(null, null, Ct, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: tt => "_samples" in tt,
              get: tt => tt._samples,
              set: (tt, pt) => {
                tt._samples = pt
              }
            },
            metadata: ht
          }, hp, Lp), (0, Lt.h)(null, null, jt, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: tt => "adaptScaleToCurrentViewport" in tt,
              get: tt => tt.adaptScaleToCurrentViewport,
              set: (tt, pt) => {
                tt.adaptScaleToCurrentViewport = pt
              }
            },
            metadata: ht
          }, Rp, Ap), ht && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ht
          })
        })(), tt
      })(),
      ft = !1;

    function Kt() {
      ft || (ft = !0, mt.b.prototype.setTextureFromPostProcess = function(tt, pt, ht) {
        let Lt = null;
        pt && (pt._forcedOutputTexture ? Lt = pt._forcedOutputTexture : pt._textures.data[pt._currentRenderTextureInd] && (Lt = pt._textures.data[pt._currentRenderTextureInd])), this._bindTexture(tt, Lt?.texture ?? null, ht)
      }, mt.b.prototype.setTextureFromPostProcessOutput = function(tt, pt, ht) {
        this._bindTexture(tt, pt?._outputTexture?.texture ?? null, ht)
      }, Ut.b.prototype.setTextureFromPostProcess = function(tt, pt) {
        this._engine.setTextureFromPostProcess(this._samplers[tt], pt, tt)
      }, Ut.b.prototype.setTextureFromPostProcessOutput = function(tt, pt) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[tt], pt, tt)
      }, (0, kt.e)("BABYLON.PostProcess", rt))
    }
  },
  57991: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      e: () => At
    });
    var Lt = ht(57978),
      Rt = ht(41251);
    class At extends Lt.g {
      _gatherImports(tt, pt) {
        tt ? (this._webGPUReady = !0, pt.push(Promise.all([ht.e(737).then((() => ht(68621)))]))) : pt.push(Promise.all([ht.e(738).then((() => ht(68629)))])), super._gatherImports(tt, pt)
      }
      constructor(tt) {
        let pt = arguments.length > 2 ? arguments[2] : void 0;
        const ht = {
          name: tt,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Rt.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: At.FragmentUrl,
          ...pt
        };
        ht.engine || (ht.engine = Rt.d.LastCreatedEngine), super(ht)
      }
    }
    At.FragmentUrl = "pass";
    class bt extends Lt.g {
      _gatherImports(tt, pt) {
        tt ? (this._webGPUReady = !0, pt.push(Promise.all([ht.e(739).then((() => ht(68638)))]))) : pt.push(Promise.all([ht.e(740).then((() => ht(68647)))])), super._gatherImports(tt, pt)
      }
      constructor(tt) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: tt,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Rt.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: bt.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(tt) {
        if (!(tt < 0 || tt > 5)) switch (this._face = tt, this._face) {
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
    bt.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);