export const id = 663;
export const ids = [663];
export const modules = {
  56734: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ds
    });
    var Ps = qs(40093),
      as = qs(40067),
      Ys = qs(44014),
      bs = qs(43686),
      gs = qs(43453),
      vs = qs(41789),
      Fs = qs(43671),
      zs = qs(43696),
      Xs = qs(40078),
      ds = qs(43419),
      os = qs(43646),
      Bs = qs(43736);
    class Os {
      get renderList() {
        return this._renderList
      }
      set renderList(ss) {
        this._renderList !== ss && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ss && (this._unObserveRenderList = (0, Xs.g)(ss, this._renderListHasChanged)), this._renderList = ss)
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
              const Ms = this._renderPassIds[ss];
              this._engine._renderPassNames[Ms] = `${this._name}#${ss}`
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
      setMaterialForRendering(ss, Ms) {
        let qs;
        qs = Array.isArray(ss) ? ss : [ss];
        for (let Ps = 0; Ps < qs.length; ++Ps)
          for (let ss = 0; ss < this.options.numPasses; ++ss) {
            let as = qs[Ps];
            qs[Ps].yN && (as = qs[Ps].Szs), as.setMaterialForRenderPass(this._renderPassIds[ss], void 0 !== Ms ? Array.isArray(Ms) ? Ms[ss] : Ms : void 0)
          }
      }
      _freezeActiveMeshes(ss) {
        this._freezeActiveMeshesCancel = (0, ds.g)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ss)
            for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ss, Ms) => {
          this._freezeActiveMeshesCancel = null, Ms ? (vs.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ss && vs.e.Error(ss)) : (vs.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ss && (vs.e.Error(ss), ss.stack && vs.e.Error(ss.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ss, Ms, qs) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ss, Ms) => {
          const qs = this._renderList ? this._renderList.length : 0;
          if (0 === Ms && qs > 0 || 0 === qs)
            for (const Ps of this._scene.meshes) Ps._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new Ps.d, this.onAfterRenderObservable = new Ps.d, this.onBeforeRenderingManagerRenderObservable = new Ps.d, this.onAfterRenderingManagerRenderObservable = new Ps.d, this.onInitRenderingObservable = new Ps.d, this.onFinishRenderingObservable = new Ps.d, this.onFastPathRenderObservable = new Ps.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new os.e(256), this._activeBoundingBoxes = new os.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ss, this._scene = Ms, this._engine = this._scene.hB(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...qs
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new zs.c(Ms), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ss of this._scene.lights) ss.getTypeID() === Bs.c.LIGHTTYPEID_CLUSTERED_CONTAINER && ss.isSupported && ss._updateBatches(this.activeCamera).render()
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
      _createSceneUBO(ss, Ms) {
        const qs = this._scene.hB(),
          Ps = new Fs.c(qs, void 0, Ms, ss, void 0, !1);
        return Ps.addUniform("viewProjection", 16), Ms && Ps.addUniform("viewProjectionR", 16), Ps.addUniform("view", 16), Ps.addUniform("projection", 16), Ps.addUniform("vEyePosition", 4), Ps.addUniform("inverseProjection", 16), Ps
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ss = this._engine._currentRenderTarget,
          Ms = !(!ss || !ss.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ss = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ss} for ${this.name}`, Ms)), this._sceneUBOIsMultiview.push(Ms)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Ms && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Ms), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Ms);
        const qs = this._sceneUBOs[this._currentSceneUBOIndex++];
        return qs.unbindEffect(), qs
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
      isReadyForRendering(ss, Ms) {
        this.prepareRenderList(), this.initRender(ss, Ms);
        const qs = this._checkReadiness();
        return this.finishRender(), qs
      }
      prepareRenderList() {
        const ss = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Ms = 0; Ms < this._waitingRenderList.length; Ms++) {
              const qs = this._waitingRenderList[Ms],
                Ps = ss.getMeshById(qs);
              Ps && this.renderList.push(Ps)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ss = this._scene.meshes;
          for (let Ms = 0; Ms < ss.length; Ms++) {
            const qs = ss[Ms];
            this.renderListPredicate(qs) && this.renderList.push(qs)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ss, Ms) {
        const qs = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), qs && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(qs.getViewMatrix(), qs.getProjectionMatrix(!0)), this._scene._activeCamera = qs, this._engine.setViewport(qs.rigParent ? qs.rigParent.viewport : qs.viewport, ss, Ms)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ss = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ss.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ss._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ss.activeCamera && ss.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ss.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ss], this.onBeforeRenderObservable.notifyObservers(ss);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ss);
        else {
          const Ms = this._prepareRenderingManager(ss),
            qs = this._scene.getOutlineRenderer?.(),
            Ps = qs?.enabled;
          qs && (qs.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ss), this._renderingManager.render(this.customRenderFunction, Ms, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ss), qs && (qs.enabled = Ps)
        }
        Ms || this.onAfterRenderObservable.notifyObservers(ss), this._engine.currentRenderPassId = qs
      }
      _checkReadiness() {
        const ss = this._scene,
          Ms = this._engine.currentRenderPassId;
        let qs = !0;
        ss.getViewMatrix() || ss.updateTransformMatrix();
        const Ps = this.options.numPasses;
        for (let as = 0; as < Ps && qs; as++) {
          const Ms = this.renderList ? this.renderList : ss.frameGraph ? ss.meshes : ss.getActiveMeshes().data,
            Ys = this.renderList || ss.frameGraph ? Ms.length : ss.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[as], this.onBeforeRenderObservable.notifyObservers(as);
          let bs = null,
            gs = Ys;
          this.getCustomRenderList && (bs = this.getCustomRenderList(as, Ms, Ys), bs && (gs = bs.length)), bs || (bs = Ms), this.options.doNotChangeAspectRatio || ss.updateTransformMatrix(!0);
          for (let ss = 0; ss < gs && qs; ++ss) {
            const Ms = bs[ss];
            if (!Ms.isEnabled() || Ms.isBlocked || !Ms.isVisible || !Ms.iH) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Ms, this.refreshRate, !0)) {
                qs = !1;
                continue
              }
            } else if (!Ms.isReady(!0)) {
              qs = !1;
              continue
            }
            let Ps = Ms._edgesRenderer,
              as = Ms.hasThinInstances;
            if (Ms.yN) {
              const ss = Ms.Szs;
              ss.edgesShareWithInstances && ss._edgesRenderer?.isEnabled && (Ps = ss._edgesRenderer, as = !0)
            } else Ms.czs && Ms.edgesShareWithInstances && (as = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && Ps?.isEnabled && (Ps.isReady(as) || (qs = !1))
          }
          if (this.renderParticles && ss.particlesEnabled) {
            const Ms = this.particleSystemList || ss.DH;
            for (const ss of Ms) ss.isReady() || (qs = !1)
          }
          if (this.renderSprites && ss.spritesEnabled) {
            const Ms = this.spriteManagerList || ss.spriteManagers;
            if (Ms)
              for (const Ps of Ms) ss.activeCamera && 0 === (Ps.layerMask & ss.activeCamera.layerMask) || Ps.isReady && !Ps.isReady() && (qs = !1)
          }
          this.onAfterRenderObservable.notifyObservers(as), Ps > 1 && (ss.incrementRenderId(), ss.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Ms, qs
      }
      _prepareRenderingManager() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = this._scene;
        let Ps, as, Ys = null;
        const bs = this.renderList ? this.renderList : qs.frameGraph ? qs.meshes : qs.getActiveMeshes().data,
          gs = this.renderList || qs.frameGraph ? bs.length : qs.getActiveMeshes().length;
        if (this.getCustomRenderList && (Ys = this.getCustomRenderList(ss, bs, gs)), Ys) Ps = Ys.length, as = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Ms && !this._engine.isWebGPU) return bs;
          this._defaultRenderListPrepared = !0, Ys = bs, Ps = gs, as = !this.renderList || this.forceLayerMaskCheck
        }
        const vs = qs.activeCamera,
          Fs = this.cameraForLOD ?? vs,
          zs = qs.getBoundingBoxRenderer?.();
        if (qs._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && zs) {
            zs.reset();
            for (let ss = 0; ss < this._activeBoundingBoxes.length; ss++) {
              const Ms = this._activeBoundingBoxes.data[ss];
              zs.renderList.push(Ms)
            }
          }
          return Ys
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), zs && zs.reset(), this.renderMeshes) {
          const ss = qs.getRenderId(),
            Ms = qs.getFrameId();
          for (let bs = 0; bs < Ps; bs++) {
            const Ps = Ys[bs];
            if (Ps && !Ps.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(Ps, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!Ps.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Ys, bs;
              if (Fs) {
                const ss = Ps._internalAbstractMeshDataInfo._currentLOD.get(Fs);
                ss && ss[1] === Ms ? Ys = ss[0] : (Ys = qs.customLODSelector ? qs.customLODSelector(Ps, Fs) : Ps.getLOD(Fs), ss ? (ss[0] = Ys, ss[1] = Ms) : Ps._internalAbstractMeshDataInfo._currentLOD.set(Fs, [Ys, Ms]))
              } else Ys = Ps;
              if (!Ys) continue;
              if (Ys !== Ps && 0 !== Ys.billboardMode && Ys.computeWorldMatrix(), Ys._preActivateForIntermediateRendering(ss), bs = !(!as || !vs) && 0 === (Ps.layerMask & vs.layerMask), Ps.isEnabled() && Ps.isVisible && Ps.iH && !bs) {
                if (this._activeMeshes.push(Ps), Ys._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Ys !== Ps && Ys._activate(ss, !0), this.enableBoundingBoxRendering && zs && zs._preActiveMesh(Ps), Ps._activate(ss, !0) && Ps.iH.length) {
                  Ps.yN ? Ps._internalAbstractMeshDataInfo._actAsRegularMesh && (Ys = Ps) : Ys._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Ys._internalAbstractMeshDataInfo._isActiveIntermediate = !0, qs._prepareSkeleton(Ys);
                  for (let ss = 0; ss < Ys.iH.length; ss++) {
                    const Ms = Ys.iH[ss];
                    this.enableBoundingBoxRendering && zs && zs._evaluateSubMesh(Ps, Ms), this._renderingManager.dispatch(Ms, Ys)
                  }
                }
                Ps._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && zs && Ms)
          for (let Xs = 0; Xs < zs.renderList.length; Xs++) {
            const ss = zs.renderList.data[Xs];
            this._activeBoundingBoxes.push(ss)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ss = this.particleSystemList || qs.DH;
          for (let Ms = 0; Ms < ss.length; Ms++) {
            const qs = ss[Ms],
              Ps = qs.emitter;
            qs.isStarted() && Ps && (!Ps.position || Ps.isEnabled()) && this._renderingManager.dispatchParticles(qs)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Ys
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ss, Ms, qs, Ps)
      }
      setRenderingAutoClearDepthStencil(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ss, Ms, qs, Ps), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ss = new Os(this.name, this._scene, this.options);
        return this.renderList && (ss.renderList = this.renderList.slice(0)), ss
      }
      dispose() {
        const ss = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Ms = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let qs = 0; qs < Ms; qs++) {
          const Ms = ss[qs];
          Ms && void 0 !== Ms.getMaterialForRenderPass(this.renderPassId) && Ms.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const qs of this._sceneUBOs) qs.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === Os.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Os.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    Os.REFRESHRATE_RENDER_ONCE = 0, Os.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Os.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var is = qs(43408);
    class Ds extends Ys.e {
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
      setMaterialForRendering(ss, Ms) {
        this._objectRenderer.setMaterialForRendering(ss, Ms)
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
        const Ms = this.kN();
        Ms && Ms.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ss, Ms, qs) {
        let bs, gs, Fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          zs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Xs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          ds = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Ys.e.TRILINEAR_SAMPLINGMODE,
          Bs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          is = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Ds = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          ts = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Gs = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          Zs = arguments.length > 13 ? arguments[13] : void 0,
          Us = arguments.length > 14 ? arguments[14] : void 0,
          Qs = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Ws = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Es = !0,
          cs = !1;
        if ("object" === typeof Fs) {
          const ss = Fs;
          Fs = !!ss.generateMipMaps, zs = ss.doNotChangeAspectRatio ?? !0, Xs = ss.type ?? 0, ds = !!ss.isCube, os = ss.samplingMode ?? Ys.e.TRILINEAR_SAMPLINGMODE, Bs = ss.generateDepthBuffer ?? !0, is = !!ss.generateStencilBuffer, Ds = !!ss.isMulti, ts = ss.format ?? 5, Gs = !!ss.delayAllocation, Zs = ss.samples, Us = ss.creationFlags, Qs = !!ss.noColorAttachment, Ws = !!ss.useSRGBBuffer, bs = ss.colorAttachment, Es = ss.gammaSpace ?? Es, gs = ss.existingObjectRenderer, cs = !!ss.enableClusteredLights
        }
        if (super(null, qs, !Fs, void 0, os, void 0, void 0, void 0, void 0, ts), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new Ps.d, this.onAfterUnbindObservable = new Ps.d, this.onClearObservable = new Ps.d, this.onResizeObservable = new Ps.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = as.l.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(qs = this.kN())) return;
        const Ss = this.kN().hB();
        this._gammaSpace = Es, this._coordinatesMode = Ys.e.PROJECTION_MODE, this.name = ss, this.isRenderTarget = !0, this._initialSizeParameter = Ms, this._dontDisposeObjectRenderer = !!gs, this._processSizeParameter(Ms), this._objectRenderer = gs ?? new Os(ss, qs, {
          numPasses: ds ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: zs,
          enableClusteredLights: cs
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ss = this._scene;
          if (!this._disableEngineStages)
            for (const Ms of ss._beforeRenderTargetClearStage) Ms.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Ss) : this.skipInitialClear || Ss.clear(this.clearColor ?? ss.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ss.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Ms of ss._beforeRenderTargetDrawStage) Ms.action(this, this._currentFaceIndex, this._currentLayer);
          Ss._debugPushGroup && Ss._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Ss._debugPopGroup && Ss._debugPopGroup(), !this._disableEngineStages)
            for (const Ms of this._scene._afterRenderTargetDrawStage) Ms.action(this, this._currentFaceIndex, this._currentLayer);
          const ss = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Ms of this._scene._afterRenderTargetPostProcessStage) Ms.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ss), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Ss) : vs.e.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Ss) : this.skipInitialClear || Ss.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Ss.onResizeObservable.add((() => {})), this._generateMipMaps = !!Fs, this._doNotChangeAspectRatio = zs, Ds || (this._renderTargetOptions = {
          generateMipMaps: Fs,
          type: Xs,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Bs,
          generateStencilBuffer: is,
          samples: Zs,
          creationFlags: Us,
          noColorAttachment: Qs,
          useSRGBBuffer: Ws,
          colorAttachment: bs,
          label: this.name
        }, this.samplingMode === Ys.e.NEAREST_SAMPLINGMODE && (this.wrapU = Ys.e.CLAMP_ADDRESSMODE, this.wrapV = Ys.e.CLAMP_ADDRESSMODE), Gs || (ds ? (this._renderTarget = qs.hB().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Ys.e.INVCUBIC_MODE, this._textureMatrix = as.c.Identity()) : this._renderTarget = qs.hB().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== Zs && (this.samples = Zs)))
      }
      createDepthStencilTexture() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Ys = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ss, Ms, qs, Ps, as, Ys)
      }
      _processSizeParameter(ss) {
        if (ss.ratio) {
          this._sizeRatio = ss.ratio;
          const Ms = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Ms.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Ms.getRenderHeight(), this._sizeRatio)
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
          const ss = this.kN();
          if (!ss) return;
          this._postProcessManager = new bs.e(ss), this._postProcesses = new Array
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
        const Ms = this._postProcesses.indexOf(ss); - 1 !== Ms && (this._postProcesses.splice(Ms, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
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
        const Ms = this._size.depth;
        return Ms || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ss) {
        const Ms = Math.max(1, this.getRenderSize() * ss);
        this.resize(Ms)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ss) {
        const Ms = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const qs = this.kN();
        qs && (this._processSizeParameter(ss), this._renderTarget = Ms ? qs.hB().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : qs.hB().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ss, Ms)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => qs(56747))).then((ss => this._dumpTools = ss))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ss = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ss
      }
      _render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = this.kN();
        if (!qs) return;
        void 0 !== this.useCameraPostProcesses && (ss = this.useCameraPostProcesses);
        const Ps = qs.hB();
        if (Ps._debugPushGroup && Ps._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let as = 0; as < 6; as++) this._renderToTarget(as, ss, Ms), qs.incrementRenderId(), qs.resetCachedMaterial();
          else this._renderToTarget(0, ss, Ms);
        else
          for (let as = 0; as < this.getRenderLayers(); as++) this._renderToTarget(0, ss, Ms, as), qs.incrementRenderId(), qs.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), Ps._debugPopGroup && Ps._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ss, Ms) {
        const qs = ss * Ms,
          Ps = (0, gs.k)(qs + 16384 / (128 + qs));
        return Math.min((0, gs.c)(ss), Ps)
      }
      _bindFrameBuffer() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const qs = this.kN();
        if (!qs) return;
        const Ps = qs.hB();
        this._renderTarget && Ps.bindFramebuffer(this._renderTarget, this.isCube ? ss : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Ms)
      }
      _unbindFrameBuffer(ss, Ms) {
        this._renderTarget && ss.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Ms)
        }))
      }
      _prepareFrame(ss, Ms, qs, Ps) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Ms, qs) : Ps && ss.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Ms, qs)
      }
      _renderToTarget(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const as = this.kN();
        if (!as) return;
        const Ys = as.hB();
        this._currentFaceIndex = ss, this._currentLayer = Ps, this._currentUseCameraPostProcess = Ms, this._currentDumpForDebug = qs, this._prepareFrame(as, ss, Ps, Ms), this._objectRenderer.render(ss + Ps, !0), this._unbindFrameBuffer(Ys, ss), this._texture && this.isCube && 5 === ss && Ys.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ss, Ms, qs, Ps)
      }
      setRenderingAutoClearDepthStencil(ss, Ms) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ss, Ms)
      }
      clone() {
        const ss = this.getSize(),
          Ms = new Ds(this.name, ss, this.kN(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Ms.hasAlpha = this.hasAlpha, Ms.level = this.level, Ms.coordinatesMode = this.coordinatesMode, this.renderList && (Ms.renderList = this.renderList.slice(0)), Ms
      }
      serialize() {
        if (!this.name) return null;
        const ss = super.serialize();
        if (ss.renderTargetSize = this.getRenderSize(), ss.renderList = [], this.renderList)
          for (let Ms = 0; Ms < this.renderList.length; Ms++) ss.renderList.push(this.renderList[Ms].id);
        return ss
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.kN().hB().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ss = this.kN();
        if (!ss) return;
        let Ms = ss.customRenderTargets.indexOf(this);
        Ms >= 0 && ss.customRenderTargets.splice(Ms, 1);
        for (const qs of ss.cameras) Ms = qs.customRenderTargets.indexOf(this), Ms >= 0 && qs.customRenderTargets.splice(Ms, 1);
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
    Ds.REFRESHRATE_RENDER_ONCE = Os.REFRESHRATE_RENDER_ONCE, Ds.REFRESHRATE_RENDER_ONEVERYFRAME = Os.REFRESHRATE_RENDER_ONEVERYFRAME, Ds.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Os.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Ds.prototype, "noPrePassRenderer") || Object.defineProperty(Ds.prototype, "noPrePassRenderer", (0, is.g)("RenderTargetTexture", "noPrePassRenderer"))
  },
  56712: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs,
      i: () => zs
    });
    var Ps = qs(43680),
      as = qs(41144),
      Ys = qs(40093),
      bs = qs(43372),
      gs = qs(43863);
    const vs = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Fs {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vs;
        this._fullscreenViewport = new as.c(0, 0, 1, 1);
        const qs = Ms.positions ?? vs.positions,
          Ys = Ms.indices ?? vs.indices;
        this.engine = ss, this._vertexBuffers = {
          [Ps.g.PositionKind]: new Ps.g(ss, qs, Ps.g.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ss.createIndexBuffer(Ys), this._indexBufferLength = Ys.length, this._onContextRestoredObserver = ss.eB.add((() => {
          this._indexBuffer = ss.createIndexBuffer(Ys);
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Ms, this.engine.stencilState.stencilTest = qs, this.engine.enableEffect(ss.drawWrapper), this.bindBuffers(ss.effect), ss.onApplyObservable.notifyObservers({})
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ss.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const qs = null === Ms ? null : this._isRenderTargetTexture(Ms) ? Ms.renderTarget : Ms;
        qs && this.engine.bindFramebuffer(qs), this.applyEffectWrapper(ss), this.draw(), qs && this.engine.unBindFramebuffer(qs), this.restoreStates()
      }
      dispose() {
        const ss = this._vertexBuffers[Ps.g.PositionKind];
        ss && (ss.dispose(), delete this._vertexBuffers[Ps.g.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.eB.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class zs {
      static RegisterShaderCodeProcessing(ss, Ms) {
        Ms ? zs._CustomShaderCodeProcessing[ss ?? ""] = Ms : delete zs._CustomShaderCodeProcessing[ss ?? ""]
      }
      static _GetShaderCodeProcessing(ss) {
        return zs._CustomShaderCodeProcessing[ss] ?? zs._CustomShaderCodeProcessing[""]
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
        this.alphaMode = 0, this.onEffectCreatedObservable = new Ys.d(void 0, !0), this.onApplyObservable = new Ys.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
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
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.eB.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new gs.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Ms = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Ms, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ps = arguments.length > 2 ? arguments[2] : void 0,
          as = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, as && this._importPromises.push(...as);
        const Ys = this.options.engine.isWebGPU && !zs.ForceGLSL;
        this._gatherImports(Ys, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Ys && this._webGPUReady ? qs.e(716).then((() => qs(67427))) : qs.e(705).then((() => qs(67280)))), void 0 !== Ps && Ps(Ys, this._importPromises), Ys && this._webGPUReady && (this.options.shaderLanguage = 1), ss || this.updateEffect(Ms)
      }
      updateEffect() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ps = arguments.length > 3 ? arguments[3] : void 0,
          as = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 ? arguments[5] : void 0,
          gs = arguments.length > 6 ? arguments[6] : void 0,
          vs = arguments.length > 7 ? arguments[7] : void 0;
        const Fs = zs._GetShaderCodeProcessing(this.name);
        if (Fs?.defineCustomBindings) {
          const Ps = Ms?.slice() ?? [];
          Ps.push(...this.options.uniforms);
          const as = qs?.slice() ?? [];
          as.push(...this.options.samplers), ss = Fs.defineCustomBindings(this.name, ss, Ps, as), Ms = Ps, qs = as
        }
        this.options.defines = ss || "";
        const Xs = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let ds;
        ds = this.options.extraInitializationsAsync ? async () => {
          await (Xs?.()), await this.options.extraInitializationsAsync()
        }: Xs, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: gs ?? this._shaderPath.vertex,
          fragment: vs ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Ms || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: qs || this.options.samplers,
          defines: null !== ss ? ss : "",
          fallbacks: null,
          onCompiled: as ?? this.options.onCompiled,
          onError: Ys ?? null,
          indexParameters: Ps || this.options.indexParameters,
          processCodeAfterIncludes: Fs?.processCodeAfterIncludes ? (ss, Ms) => Fs.processCodeAfterIncludes(this.name, ss, Ms) : null,
          processFinalCode: Fs?.processFinalCode ? (ss, Ms) => Fs.processFinalCode(this.name, ss, Ms) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: ds
        }, this.options.engine) : this._drawWrapper.effect = new bs.e(this._shaderPath, this.options.attributeNames, Ms || this.options.uniforms, qs || this.options.samplerNames, this.options.engine, ss, void 0, as || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, ds), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ss && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), zs._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.hB().eB.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    zs.ForceGLSL = !1, zs._CustomShaderCodeProcessing = {}
  },
  56747: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      Dispose: () => ts,
      DumpData: () => Ds,
      DumpDataAsync: () => is,
      DumpFramebuffer: () => Os,
      DumpTools: () => Gs,
      EncodeImageAsync: () => Bs,
      RegisterDumpTools: () => Us
    });
    var Ps = qs(43529),
      as = qs(56712),
      Ys = qs(43637),
      bs = qs(40101),
      gs = qs(40091),
      vs = qs(41789),
      Fs = qs(43598),
      zs = qs(43533);
    let Xs = null;
    async function ds() {
      return Xs || (Xs = async function() {
        const ss = gs.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ss instanceof OffscreenCanvas && vs.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Ms
        } = await Promise.resolve().then((() => qs(43364)));
        if (!Ms.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const Ps = new Ms(ss, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        gs.d.Instances.pop(), gs.d.OnEnginesDisposedObservable.add((ss => {
          Ps && ss !== Ps && !Ps.WK && 0 === gs.d.Instances.length && ts()
        })), Ps.getCaps().parallelShaderCompile = void 0;
        const Ys = new as.e(Ps),
          {
            passPixelShader: bs
          } = await qs.e(724).then((() => qs(67478))),
          Fs = new as.i({
            engine: Ps,
            name: bs.name,
            fragmentShader: bs.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ss,
          dumpEngine: {
            engine: Ps,
            renderer: Ys,
            wrapper: Fs
          }
        }
      }()), await Xs
    }
    let os = (() => {
      var ss;
      let Ms, qs = [];
      return ss = class {
        static async EncodeImageAsync(ss, Ms, qs, Ps, as, bs) {
          const gs = await ds(),
            vs = gs.dumpEngine;
          vs.engine.setSize(Ms, qs, !0);
          const Fs = vs.engine.createRawTexture(ss, Ms, qs, 5, !1, !as, 1);
          return vs.renderer.setViewport(), vs.renderer.applyEffectWrapper(vs.wrapper), vs.wrapper.effect._bindTexture("textureSampler", Fs), vs.renderer.draw(), Fs.dispose(), await new Promise(((ss, Ms) => {
            Ys.j.ToBlob(gs.canvas, (qs => {
              qs ? ss(qs) : Ms(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), Ps, bs)
          }))
        }
      }, (() => {
        const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [zs.k], (0, Ps.i)(ss, null, Ms, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ss => "EncodeImageAsync" in ss,
            get: ss => ss.EncodeImageAsync
          },
          metadata: as
        }, null, qs), as && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: as
        }), (0, Ps.m)(ss, qs)
      })(), ss
    })();
    const Bs = os.EncodeImageAsync;
    async function Os(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ys = arguments.length > 5 ? arguments[5] : void 0,
        bs = arguments.length > 6 ? arguments[6] : void 0;
      const gs = await qs.readPixels(0, 0, ss, Ms);
      Ds(ss, Ms, new Uint8Array(gs.buffer), Ps, as, Ys, !0, void 0, bs)
    }
    async function is(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        as = arguments.length > 4 ? arguments[4] : void 0,
        gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        zs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Xs = arguments.length > 7 ? arguments[7] : void 0;
      if (qs instanceof Float32Array) {
        const ss = new Uint8Array(qs.length);
        let Ms = qs.length;
        for (; Ms--;) {
          const Ps = qs[Ms];
          ss[Ms] = Math.round(255 * (0, bs.Clamp)(Ps))
        }
        qs = ss
      }
      const ds = await os.EncodeImageAsync(qs, ss, Ms, Ps, gs, Xs);
      void 0 !== as && Ys.j.DownloadBlob(ds, as), ds.type !== Ps && vs.e.Warn(`DumpData: The requested mimeType '${Ps}' is not supported. The result has mimeType '${ds.type}' instead.`);
      const Bs = await ds.arrayBuffer();
      return zs ? Bs : `data:${Ps};base64,${(0,Fs.i)(Bs)}`
    }

    function Ds(ss, Ms, qs, Ps) {
      let as = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== as || Ps || (as = ""), is(ss, Ms, qs, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", as, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ss => {
        Ps && Ps(ss)
      }))
    }

    function ts() {
      Xs && (Xs?.then((ss => {
        ss.canvas instanceof HTMLCanvasElement && ss.canvas.remove(), ss.dumpEngine && (ss.dumpEngine.engine.dispose(), ss.dumpEngine.renderer.dispose(), ss.dumpEngine.wrapper.dispose())
      })), Xs = null)
    }
    const Gs = {
      DumpData: Ds,
      DumpDataAsync: is,
      DumpFramebuffer: Os,
      Dispose: ts
    };
    let Zs = !1;

    function Us() {
      if (Zs) return;
      Zs = !0;
      Ys.j.DumpData = Ds, Ys.j.DumpDataAsync = is, Ys.j.DumpFramebuffer = Os
    }
  },
  56727: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => os,
      h: () => Bs,
      i: () => Os
    });
    var Ps = qs(44014),
      as = qs(56734),
      Ys = qs(43529),
      bs = qs(56709),
      gs = qs(43552),
      vs = qs(56741),
      Fs = qs(43533);
    class zs extends bs.d {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(ss, Ms) {
        let qs = arguments.length > 4 ? arguments[4] : void 0;
        const Ps = {
          size: "number" === typeof Ms ? Ms : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: qs,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...Ms
        };
        super(ss, vs.g.FragmentUrl, {
          effectWrapper: "number" !== typeof Ms && Ms.effectWrapper ? void 0 : new vs.g(ss, qs, Ps),
          ...Ps
        })
      }
      static _Parse(ss, Ms, qs, Ps) {
        return gs.e.Parse((() => new zs(ss.name, ss.options, Ms, ss.renderTargetSamplingMode, ss._engine, ss.reusable)), ss, qs, Ps)
      }
    }(() => {
      var ss;
      let Ms, qs = bs.d,
        Ps = [];
      ss = class extends qs {
        get face() {
          return this._effectWrapper.face
        }
        set face(ss) {
          this._effectWrapper.face = ss
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ss, Ms) {
          let qs = arguments.length > 4 ? arguments[4] : void 0;
          const as = {
            size: "number" === typeof Ms ? Ms : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: qs,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Ms
          };
          super(ss, vs.g.FragmentUrl, {
            effectWrapper: "number" !== typeof Ms && Ms.effectWrapper ? void 0 : new vs.d(ss, qs, as),
            ...as
          }), (0, Ys.m)(this, Ps)
        }
        static _Parse(Ms, qs, Ps, as) {
          return gs.e.Parse((() => new ss(Ms.name, Ms.options, qs, Ms.renderTargetSamplingMode, Ms._engine, Ms.reusable)), Ms, Ps, as)
        }
      }, (() => {
        const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(qs[Symbol.metadata] ?? null) : void 0;
        Ms = [(0, Fs.M)()], (0, Ys.i)(ss, null, Ms, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ss => "face" in ss,
            get: ss => ss.face
          },
          metadata: as
        }, null, Ps), as && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: as
        })
      })()
    })();
    var Xs = qs(40101),
      ds = qs(43611);

    function os(ss, Ms, qs, Ps, as, Ys, gs, vs) {
      const Fs = Ms.hB();
      return Ms.isReady = !1, as = as ?? Ms.samplingMode, Ps = Ps ?? Ms.type, Ys = Ys ?? Ms.format, gs = gs ?? Ms.width, vs = vs ?? Ms.height, -1 === Ps && (Ps = 0), new Promise((zs => {
        const Xs = new bs.d("postprocess", ss, null, null, 1, null, as, Fs, !1, void 0, Ps, void 0, null, !1, Ys);
        Xs.externalTextureSamplerBinding = !0;
        const ds = Fs.createRenderTargetTexture({
          width: gs,
          height: vs
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: as,
          type: Ps,
          format: Ys
        });
        Xs.onEffectCreatedObservable.addOnce((ss => {
          ss.executeWhenCompiled((() => {
            Xs.onApply = ss => {
              ss._bindTexture("textureSampler", Ms), ss.setFloat2("scale", 1, 1)
            }, qs.postProcessManager.directRender([Xs], ds, !0), Fs.restoreDefaultFramebuffer(), Fs._releaseTexture(Ms), Xs && Xs.dispose(), ds._swapAndDie(Ms), Ms.type = Ps, Ms.format = 5, Ms.isReady = !0, zs(Ms)
          }))
        }))
      }))
    }
    async function Bs(ss, Ms, Ys) {
      let gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        vs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Fs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        zs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(ss) {
        if (ss.isReady()) return;
        if (ss.loadingError) throw new Error(ss.errorObject?.message || `Texture ${ss.name} errored while loading.`);
        const Ms = ss.onLoadObservable;
        if (Ms) return await new Promise((ss => Ms.addOnce((() => ss()))));
        const qs = ss._texture?.onLoadedObservable;
        if (qs) return await new Promise((ss => qs.addOnce((() => ss()))));
        throw new Error(`Cannot determine readiness of texture ${ss.name}.`)
      }(ss);
      const ds = ss.getInternalTexture(),
        os = ss.is3D || !!ds?.is3D,
        {
          width: Bs,
          height: Os
        } = ss.getSize(),
        is = Ms ?? Bs,
        Ds = Ys ?? Os;
      if (Fs || os || function(ss) {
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
        }(ss.textureFormat) || is !== Bs || Ds !== Os) {
        if (ss.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${Fs?"RTT":"compression"} is not supported.`);
        return await async function(ss, Ms, Ys, gs, vs) {
          let Fs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const zs = ss.kN(),
            Xs = zs.hB(),
            ds = ss.getInternalTexture(),
            os = ss.is3D || !!ds?.is3D;
          let Bs;
          if (Xs.isWebGPU ? os ? await qs.e(720).then((() => qs(67452))) : ss.isCube ? await qs.e(721).then((() => qs(67461))) : await qs.e(722).then((() => qs(67466))) : os ? await qs.e(717).then((() => qs(67437))) : ss.isCube ? await qs.e(718).then((() => qs(67439))) : await qs.e(719).then((() => qs(67446))), os) Bs = new bs.d("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: Ps.e.NEAREST_NEAREST_MIPNEAREST,
            engine: Xs,
            shaderLanguage: Xs.isWebGPU ? 1 : 0
          });
          else if (ss.isCube) {
            const ss = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            Bs = new bs.d("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: Ps.e.NEAREST_NEAREST_MIPNEAREST,
              engine: Xs,
              defines: ss[gs],
              shaderLanguage: Xs.isWebGPU ? 1 : 0
            })
          } else Bs = new bs.d("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: Ps.e.NEAREST_NEAREST_MIPNEAREST,
            engine: Xs,
            shaderLanguage: Xs.isWebGPU ? 1 : 0
          });
          await new Promise((ss => {
            Bs.onEffectCreatedObservable.addOnce((Ms => {
              Ms.executeWhenCompiled((() => {
                ss(0)
              }))
            }))
          }));
          const Os = new as.d("temp", {
            width: Ms,
            height: Ys
          }, zs, !1);
          Bs.onApply = function(Ms) {
            Ms.setTexture("textureSampler", ss), Ms.setFloat("lod", vs), Ms.setInt("gamma", ss.gammaSpace ? 1 : 0), os && Ms.setFloat("slice", Fs)
          };
          try {
            if (Os.renderTarget && ds) {
              const qs = ds.samplingMode;
              0 !== vs ? ss.updateSamplingMode(Ps.e.NEAREST_NEAREST_MIPNEAREST) : ss.updateSamplingMode(Ps.e.NEAREST_NEAREST), zs.postProcessManager.directRender([Bs], Os.renderTarget, !0), ss.updateSamplingMode(qs);
              const as = await Xs.readPixels(0, 0, Ms, Ys),
                bs = new Uint8Array(as.buffer, as.byteOffset, as.byteLength);
              return Xs.unBindFramebuffer(Os.renderTarget), bs
            }
            throw Error("Render to texture failed.")
          } finally {
            Os.dispose(), Bs.dispose()
          }
        }(ss, is, Ds, gs, vs, zs)
      }
      let ts = await ss.readPixels(gs, vs);
      if (!ts) throw new Error(`Failed to read pixels from texture ${ss.name}.`);
      if (ts instanceof Float32Array) {
        const ss = new Uint8Array(ts.length);
        let Ms = ts.length;
        for (; Ms--;) {
          const qs = ts[Ms];
          ss[Ms] = Math.round(255 * (0, Xs.Clamp)(qs))
        }
        ts = ss
      }
      const Gs = is * Ds,
        Zs = 4 * Gs;
      if (ts.length !== Zs) {
        const ss = 0 === Gs ? 0 : ts.length / Gs;
        if (1 === ss || 2 === ss || 3 === ss) {
          const Ms = new Uint8Array(Zs);
          for (let qs = 0, Ps = 0, as = 0; qs < Gs; qs++, as += 4) {
            const qs = ts[Ps++];
            if (1 === ss) {
              Ms[as] = qs, Ms[as + 1] = qs, Ms[as + 2] = qs, Ms[as + 3] = 255;
              continue
            }
            const Ys = ts[Ps++];
            2 !== ss ? (Ms[as] = qs, Ms[as + 1] = Ys, Ms[as + 2] = ts[Ps++], Ms[as + 3] = 255) : (Ms[as] = qs, Ms[as + 1] = Ys, Ms[as + 2] = 0, Ms[as + 3] = 255)
          }
          return Ms
        }
      }
      return ts
    }
    const Os = {
      CreateResizedCopy: function(ss, Ms, qs) {
        let Ys = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const bs = ss.kN(),
          gs = bs.hB(),
          vs = new as.d("resized" + ss.name, {
            width: Ms,
            height: qs
          }, bs, !ss.noMipmap, !0, ss._texture.type, !1, ss.samplingMode, !1);
        vs.wrapU = ss.wrapU, vs.wrapV = ss.wrapV, vs.uOffset = ss.uOffset, vs.vOffset = ss.vOffset, vs.uScale = ss.uScale, vs.vScale = ss.vScale, vs.uAng = ss.uAng, vs.vAng = ss.vAng, vs.wAng = ss.wAng, vs.coordinatesIndex = ss.coordinatesIndex, vs.level = ss.level, vs.anisotropicFilteringLevel = ss.anisotropicFilteringLevel, vs._texture.isReady = !1, ss.wrapU = Ps.e.CLAMP_ADDRESSMODE, ss.wrapV = Ps.e.CLAMP_ADDRESSMODE;
        const Fs = new zs("pass", 1, null, Ys ? Ps.e.BILINEAR_SAMPLINGMODE : Ps.e.NEAREST_SAMPLINGMODE, gs, !1, 0);
        return Fs.externalTextureSamplerBinding = !0, Fs.onEffectCreatedObservable.addOnce((Ms => {
          Ms.executeWhenCompiled((() => {
            Fs.onApply = function(Ms) {
              Ms.setTexture("textureSampler", ss)
            };
            const Ms = vs.renderTarget;
            Ms && (bs.postProcessManager.directRender([Fs], Ms), gs.unBindFramebuffer(Ms), vs.disposeFramebufferObjects(), Fs.dispose(), vs.getInternalTexture().isReady = !0)
          }))
        })), vs
      },
      ApplyPostProcess: os,
      ToHalfFloat: ds.f,
      FromHalfFloat: ds.d,
      GetTextureDataAsync: Bs
    }
  },
  56709: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Bs
    });
    var Ps = qs(43529),
      as = qs(43646),
      Ys = qs(40093),
      bs = qs(40067),
      gs = qs(43372),
      vs = qs(43533),
      Fs = qs(43552),
      zs = qs(40115),
      Xs = qs(43425),
      ds = qs(43453),
      os = qs(56712);
    let Bs = (() => {
        var ss;
        let Ms, gs, Xs, Bs, Os, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, cs, Ss, ps, Hs = [],
          Ks = [],
          ns = [],
          Is = [],
          ks = [],
          xs = [],
          Ls = [],
          Ts = [],
          ls = [],
          As = [],
          fs = [],
          Rs = [],
          ys = [],
          Cs = [],
          es = [],
          hs = [],
          Ns = [],
          us = [],
          Vs = [],
          ws = [],
          rs = [],
          ms = [],
          sM = [],
          MM = [],
          qM = [],
          PM = [],
          aM = [],
          YM = [],
          bM = [];
        return ss = class {
          static get ForceGLSL() {
            return os.i.ForceGLSL
          }
          static set ForceGLSL(ss) {
            os.i.ForceGLSL = ss
          }
          static RegisterShaderCodeProcessing(ss, Ms) {
            os.i.RegisterShaderCodeProcessing(ss, Ms)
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
            return this.SMs
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.BPs(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Ms, qs, gs, vs, Fs, zs) {
            let Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              ds = arguments.length > 7 ? arguments[7] : void 0,
              Bs = arguments.length > 8 ? arguments[8] : void 0,
              Os = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Ds = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              ts = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Gs = arguments.length > 12 ? arguments[12] : void 0,
              Zs = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Us = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Qs = arguments.length > 15 ? arguments[15] : void 0,
              Ws = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Ps.m)(this, Hs), null), this.uniqueId = (0, Ps.m)(this, Ks, void 0), this.width = ((0, Ps.m)(this, ns), (0, Ps.m)(this, Is, -1)), this.height = ((0, Ps.m)(this, ks), (0, Ps.m)(this, xs, -1)), this.nodeMaterialSource = ((0, Ps.m)(this, Ls), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Ps.m)(this, Ts, void 0), this.clearColor = ((0, Ps.m)(this, ls), (0, Ps.m)(this, As, void 0)), this.autoClear = ((0, Ps.m)(this, fs), (0, Ps.m)(this, Rs, !0)), this.forceAutoClearInAlphaMode = ((0, Ps.m)(this, ys), (0, Ps.m)(this, Cs, !1)), this.alphaConstants = ((0, Ps.m)(this, es), (0, Ps.m)(this, hs, void 0)), this.animations = ((0, Ps.m)(this, Ns), []), this.enablePixelPerfectMode = (0, Ps.m)(this, us, !1), this.forceFullscreenViewport = ((0, Ps.m)(this, Vs), (0, Ps.m)(this, ws, !0)), this.inspectableCustomProperties = (0, Ps.m)(this, rs), this.scaleMode = (0, Ps.m)(this, ms, 1), this.alwaysForcePOT = ((0, Ps.m)(this, sM), (0, Ps.m)(this, MM, !1)), this._samples = ((0, Ps.m)(this, qM), (0, Ps.m)(this, PM, 1)), this.adaptScaleToCurrentViewport = ((0, Ps.m)(this, aM), (0, Ps.m)(this, YM, !1)), this.doNotSerialize = ((0, Ps.m)(this, bM), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new as.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new bs.k(1, 1), this._texelSize = bs.k.Zero(), this.onActivateObservable = new Ys.d, this.onSizeChangedObservable = new Ys.d, this.onApplyObservable = new Ys.d, this.onBeforeRenderObservable = new Ys.d, this.onAfterRenderObservable = new Ys.d, this.lN = new Ys.d, is();
            let Es, cs = 1,
              Ss = null;
            if (gs && !Array.isArray(gs)) {
              const ss = gs;
              gs = ss.uniforms ?? null, vs = ss.samplers ?? null, cs = ss.size ?? 1, zs = ss.camera ?? null, Xs = ss.samplingMode ?? 1, ds = ss.engine, Bs = ss.reusable, Os = Array.isArray(ss.defines) ? ss.defines.join("\n") : ss.defines ?? null, Ds = ss.textureType ?? 0, ts = ss.vertexUrl ?? "postprocess", Gs = ss.indexParameters, Zs = ss.blockCompilation ?? !1, Us = ss.textureFormat ?? 5, Qs = ss.shaderLanguage ?? 0, Ss = ss.uniformBuffers ?? null, Ws = ss.extraInitializations, Es = ss.effectWrapper
            } else Fs && (cs = "number" === typeof Fs ? Fs : {
              width: Fs.width,
              height: Fs.height
            });
            if (this._useExistingThinPostProcess = !!Es, this._effectWrapper = Es ?? new os.i({
                name: Ms,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: qs,
                engine: ds || zs?.kN().hB(),
                uniforms: gs,
                samplers: vs,
                uniformBuffers: Ss,
                defines: Os,
                vertexUrl: ts,
                indexParameters: Gs,
                blockCompilation: !0,
                shaderLanguage: Qs,
                extraInitializations: void 0
              }), this.name = Ms, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != zs ? (this.SMs = zs, this._scene = zs.kN(), zs.attachPostProcess(this), this._engine = this._scene.hB(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : ds && (this._engine = ds, this._engine.postProcesses.push(this)), this._options = cs, this.renderTargetSamplingMode = Xs || 1, this._reusable = Bs || !1, this._textureType = Ds, this._textureFormat = Us, this._shaderLanguage = Qs || 0, this._samplers = vs || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = qs, this._vertexUrl = ts, this._parameters = gs || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Ss || [], this._indexParameters = Gs, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Ms = [];
              this._gatherImports(this._engine.isWebGPU && !ss.ForceGLSL, Ms), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(Zs, Os, Ws, Ms)
            }
          }
          _gatherImports() {
            let ss = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ss.push(Promise.all([qs.e(716).then((() => qs(67427)))])) : ss.push(Promise.all([qs.e(705).then((() => qs(67280)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          hB() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(ss) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ss, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new as.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Ps = arguments.length > 3 ? arguments[3] : void 0,
              as = arguments.length > 4 ? arguments[4] : void 0,
              Ys = arguments.length > 5 ? arguments[5] : void 0,
              bs = arguments.length > 6 ? arguments[6] : void 0,
              gs = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ss, Ms, qs, Ps, as, Ys, bs, gs), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ss, Ms) {
            let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let as = 0; as < this._textureCache.length; as++)
              if (this._textureCache[as].texture.width === ss.width && this._textureCache[as].texture.height === ss.height && this._textureCache[as].postProcessChannel === qs && this._textureCache[as].texture._generateDepthBuffer === Ms.generateDepthBuffer && this._textureCache[as].texture.samples === Ms.samples) return this._textureCache[as].texture;
            const Ps = this._engine.createRenderTargetTexture(ss, Ms);
            return this._textureCache.push({
              texture: Ps,
              postProcessChannel: qs,
              lastUsedRenderId: -1
            }), Ps
          }
          _flushTextureCache() {
            const ss = this._renderId;
            for (let Ms = this._textureCache.length - 1; Ms >= 0; Ms--)
              if (ss - this._textureCache[Ms].lastUsedRenderId > 100) {
                let ss = !1;
                for (let qs = 0; qs < this._textures.length; qs++)
                  if (this._textures.data[qs] === this._textureCache[Ms].texture) {
                    ss = !0;
                    break
                  } ss || (this._textureCache[Ms].texture.dispose(), this._textureCache.splice(Ms, 1))
              }
          }
          resize(ss, Ms) {
            let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ss, this.height = Ms;
            let Ys = null;
            if (qs)
              for (let vs = 0; vs < qs._postProcesses.length; vs++)
                if (null !== qs._postProcesses[vs]) {
                  Ys = qs._postProcesses[vs];
                  break
                } const bs = {
                width: this.width,
                height: this.height
              },
              gs = {
                generateMipMaps: Ps,
                generateDepthBuffer: as || Ys === this,
                generateStencilBuffer: (as || Ys === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(bs, gs, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(bs, gs, 1)), this._texelSize.BPs(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ss;
            if (this._shareOutputWithPostProcess) ss = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ss = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Ms;
              ss = this.inputTexture;
              for (let qs = 0; qs < this._textureCache.length; qs++)
                if (this._textureCache[qs].texture === ss) {
                  Ms = this._textureCache[qs];
                  break
                } Ms && (Ms.lastUsedRenderId = this._renderId)
            }
            return ss
          }
          activate(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              qs = arguments.length > 2 ? arguments[2] : void 0;
            const Ps = null === ss || void 0 !== ss.cameraRigMode ? ss || this.SMs : null,
              as = Ps?.kN() ?? ss,
              Ys = as.hB(),
              bs = Ys.getCaps().maxTextureSize,
              gs = (Ms ? Ms.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              vs = (Ms ? Ms.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Fs = this._options.width || gs,
              zs = this._options.height || vs;
            const Xs = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let os = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ss = Ys.currentViewport;
                ss && (Fs *= ss.width, zs *= ss.height)
              }(Xs || this.alwaysForcePOT) && (this._options.width || (Fs = Ys.needPOTTextures ? (0, ds.e)(Fs, bs, this.scaleMode) : Fs), this._options.height || (zs = Ys.needPOTTextures ? (0, ds.e)(zs, bs, this.scaleMode) : zs)), this.width === Fs && this.height === zs && (os = this._getTarget()) || this.resize(Fs, zs, Ps, Xs, qs), this._textures.forEach((ss => {
                ss.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ss, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return os || (os = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.BPs(gs / Fs, vs / zs), this._engine.bindFramebuffer(os, 0, gs, vs, this.forceFullscreenViewport)) : (this._scaleRatio.BPs(1, 1), this._engine.bindFramebuffer(os, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Ps), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : as.clearColor, as._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), os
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
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.hB().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ss = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ss?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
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
            let Ms;
            if (ss = ss || this.SMs, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Ms = this._parentContainer.postProcesses.indexOf(this), Ms > -1 && this._parentContainer.postProcesses.splice(Ms, 1), this._parentContainer = null), Ms = this._engine.postProcesses.indexOf(this), -1 !== Ms && this._engine.postProcesses.splice(Ms, 1), this.lN.notifyObservers(), ss) {
              if (ss.detachPostProcess(this), Ms = ss._postProcesses.indexOf(this), 0 === Ms && ss._postProcesses.length > 0) {
                const ss = this.SMs._getFirstPostProcess();
                ss && ss.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ss = Fs.e.Serialize(this),
              Ms = this.getCamera() || this._scene && this._scene.activeCamera;
            return ss.customType = "BABYLON." + this.getClassName(), ss.cameraId = Ms ? Ms.id : null, ss.reusable = this._reusable, ss.textureType = this._textureType, ss.fragmentUrl = this._fragmentUrl, ss.parameters = this._parameters, ss.samplers = this._samplers, ss.uniformBuffers = this._uniformBuffers, ss.options = this._options, ss.defines = this._postProcessDefines, ss.textureFormat = this._textureFormat, ss.vertexUrl = this._vertexUrl, ss.indexParameters = this._indexParameters, ss
          }
          clone() {
            const Ms = this.serialize();
            Ms._engine = this._engine, Ms.cameraId = null;
            const qs = ss.Parse(Ms, this._scene, "");
            return qs ? (qs.onActivateObservable = this.onActivateObservable.clone(), qs.onSizeChangedObservable = this.onSizeChangedObservable.clone(), qs.onApplyObservable = this.onApplyObservable.clone(), qs.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), qs.onAfterRenderObservable = this.onAfterRenderObservable.clone(), qs._prePassEffectConfiguration = this._prePassEffectConfiguration, qs) : null
          }
          static Parse(ss, Ms, qs) {
            const Ps = (0, zs.b)(ss.customType);
            if (!Ps || !Ps._Parse) return null;
            const as = Ms ? Ms.getCameraById(ss.cameraId) : null;
            return Ps._Parse(ss, as, Ms, qs)
          }
          static _Parse(Ms, qs, Ps, as) {
            return Fs.e.Parse((() => new ss(Ms.name, Ms.fragmentUrl, Ms.parameters, Ms.samplers, Ms.options, qs, Ms.renderTargetSamplingMode, Ms._engine, Ms.reusable, Ms.defines, Ms.textureType, Ms.vertexUrl, Ms.indexParameters, !1, Ms.textureFormat)), Ms, Ps, as)
          }
        }, (() => {
          const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ms = [(0, vs.M)()], gs = [(0, vs.M)()], Xs = [(0, vs.M)()], Bs = [(0, vs.M)()], Os = [(0, vs.M)()], Ds = [(0, vs.s)()], ts = [(0, vs.M)()], Gs = [(0, vs.M)()], Zs = [(0, vs.M)()], Us = [(0, vs.M)()], Qs = [(0, vs.M)()], Ws = [(0, vs.M)()], Es = [(0, vs.M)()], cs = [(0, vs.M)()], Ss = [(0, vs.M)("samples")], ps = [(0, vs.M)()], (0, Ps.i)(ss, null, gs, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name
            },
            metadata: qs
          }, null, Hs), (0, Ps.i)(ss, null, Zs, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaMode" in ss,
              get: ss => ss.alphaMode
            },
            metadata: qs
          }, null, Hs), (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ss => "uniqueId" in ss,
              get: ss => ss.uniqueId,
              set: (ss, Ms) => {
                ss.uniqueId = Ms
              }
            },
            metadata: qs
          }, Ks, ns), (0, Ps.i)(null, null, Xs, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ss => "width" in ss,
              get: ss => ss.width,
              set: (ss, Ms) => {
                ss.width = Ms
              }
            },
            metadata: qs
          }, Is, ks), (0, Ps.i)(null, null, Bs, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ss => "height" in ss,
              get: ss => ss.height,
              set: (ss, Ms) => {
                ss.height = Ms
              }
            },
            metadata: qs
          }, xs, Ls), (0, Ps.i)(null, null, Os, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "renderTargetSamplingMode" in ss,
              get: ss => ss.renderTargetSamplingMode,
              set: (ss, Ms) => {
                ss.renderTargetSamplingMode = Ms
              }
            },
            metadata: qs
          }, Ts, ls), (0, Ps.i)(null, null, Ds, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "clearColor" in ss,
              get: ss => ss.clearColor,
              set: (ss, Ms) => {
                ss.clearColor = Ms
              }
            },
            metadata: qs
          }, As, fs), (0, Ps.i)(null, null, ts, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoClear" in ss,
              get: ss => ss.autoClear,
              set: (ss, Ms) => {
                ss.autoClear = Ms
              }
            },
            metadata: qs
          }, Rs, ys), (0, Ps.i)(null, null, Gs, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceAutoClearInAlphaMode" in ss,
              get: ss => ss.forceAutoClearInAlphaMode,
              set: (ss, Ms) => {
                ss.forceAutoClearInAlphaMode = Ms
              }
            },
            metadata: qs
          }, Cs, es), (0, Ps.i)(null, null, Us, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaConstants" in ss,
              get: ss => ss.alphaConstants,
              set: (ss, Ms) => {
                ss.alphaConstants = Ms
              }
            },
            metadata: qs
          }, hs, Ns), (0, Ps.i)(null, null, Qs, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "enablePixelPerfectMode" in ss,
              get: ss => ss.enablePixelPerfectMode,
              set: (ss, Ms) => {
                ss.enablePixelPerfectMode = Ms
              }
            },
            metadata: qs
          }, us, Vs), (0, Ps.i)(null, null, Ws, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceFullscreenViewport" in ss,
              get: ss => ss.forceFullscreenViewport,
              set: (ss, Ms) => {
                ss.forceFullscreenViewport = Ms
              }
            },
            metadata: qs
          }, ws, rs), (0, Ps.i)(null, null, Es, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "scaleMode" in ss,
              get: ss => ss.scaleMode,
              set: (ss, Ms) => {
                ss.scaleMode = Ms
              }
            },
            metadata: qs
          }, ms, sM), (0, Ps.i)(null, null, cs, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ss => "alwaysForcePOT" in ss,
              get: ss => ss.alwaysForcePOT,
              set: (ss, Ms) => {
                ss.alwaysForcePOT = Ms
              }
            },
            metadata: qs
          }, MM, qM), (0, Ps.i)(null, null, Ss, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ss => "_samples" in ss,
              get: ss => ss._samples,
              set: (ss, Ms) => {
                ss._samples = Ms
              }
            },
            metadata: qs
          }, PM, aM), (0, Ps.i)(null, null, ps, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ss => "adaptScaleToCurrentViewport" in ss,
              get: ss => ss.adaptScaleToCurrentViewport,
              set: (ss, Ms) => {
                ss.adaptScaleToCurrentViewport = Ms
              }
            },
            metadata: qs
          }, YM, bM), qs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qs
          })
        })(), ss
      })(),
      Os = !1;

    function is() {
      Os || (Os = !0, Xs.d.prototype.setTextureFromPostProcess = function(ss, Ms, qs) {
        let Ps = null;
        Ms && (Ms._forcedOutputTexture ? Ps = Ms._forcedOutputTexture : Ms._textures.data[Ms._currentRenderTextureInd] && (Ps = Ms._textures.data[Ms._currentRenderTextureInd])), this._bindTexture(ss, Ps?.texture ?? null, qs)
      }, Xs.d.prototype.setTextureFromPostProcessOutput = function(ss, Ms, qs) {
        this._bindTexture(ss, Ms?._outputTexture?.texture ?? null, qs)
      }, gs.e.prototype.setTextureFromPostProcess = function(ss, Ms) {
        this._engine.setTextureFromPostProcess(this._samplers[ss], Ms, ss)
      }, gs.e.prototype.setTextureFromPostProcessOutput = function(ss, Ms) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ss], Ms, ss)
      }, (0, zs.e)("BABYLON.PostProcess", Bs))
    }
  },
  56741: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      g: () => Ys
    });
    var Ps = qs(56712),
      as = qs(40091);
    class Ys extends Ps.i {
      _gatherImports(ss, Ms) {
        ss ? (this._webGPUReady = !0, Ms.push(Promise.all([qs.e(723).then((() => qs(67472)))]))) : Ms.push(Promise.all([qs.e(724).then((() => qs(67478)))])), super._gatherImports(ss, Ms)
      }
      constructor(ss) {
        let Ms = arguments.length > 2 ? arguments[2] : void 0;
        const qs = {
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || as.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Ys.FragmentUrl,
          ...Ms
        };
        qs.engine || (qs.engine = as.d.LastCreatedEngine), super(qs)
      }
    }
    Ys.FragmentUrl = "pass";
    class bs extends Ps.i {
      _gatherImports(ss, Ms) {
        ss ? (this._webGPUReady = !0, Ms.push(Promise.all([qs.e(725).then((() => qs(67481)))]))) : Ms.push(Promise.all([qs.e(726).then((() => qs(67487)))])), super._gatherImports(ss, Ms)
      }
      constructor(ss) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || as.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: bs.FragmentUrl,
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
    bs.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);