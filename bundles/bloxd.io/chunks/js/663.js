export const id = 663;
export const ids = [663];
export const modules = {
  56701: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ms
    });
    var ks = ts(40199),
      os = ts(40170),
      Es = ts(44036),
      Ps = ts(43722),
      Os = ts(43524),
      zs = ts(41872),
      hs = ts(43710),
      ps = ts(43729),
      xs = ts(40182),
      Ds = ts(43478),
      qs = ts(43692),
      fs = ts(43765);
    class Hs {
      get renderList() {
        return this._renderList
      }
      set renderList(ss) {
        this._renderList !== ss && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ss && (this._unObserveRenderList = (0, xs.d)(ss, this._renderListHasChanged)), this._renderList = ss)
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
              const Cs = this._renderPassIds[ss];
              this._engine._renderPassNames[Cs] = `${this._name}#${ss}`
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
      setMaterialForRendering(ss, Cs) {
        let ts;
        ts = Array.isArray(ss) ? ss : [ss];
        for (let ks = 0; ks < ts.length; ++ks)
          for (let ss = 0; ss < this.options.numPasses; ++ss) {
            let os = ts[ks];
            ts[ks].kN && (os = ts[ks].jps), os.setMaterialForRenderPass(this._renderPassIds[ss], void 0 !== Cs ? Array.isArray(Cs) ? Cs[ss] : Cs : void 0)
          }
      }
      _freezeActiveMeshes(ss) {
        this._freezeActiveMeshesCancel = (0, Ds.e)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ss)
            for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ss, Cs) => {
          this._freezeActiveMeshesCancel = null, Cs ? (zs.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ss && zs.e.Error(ss)) : (zs.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ss && (zs.e.Error(ss), ss.stack && zs.e.Error(ss.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ss, Cs, ts) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ss, Cs) => {
          const ts = this._renderList ? this._renderList.length : 0;
          if (0 === Cs && ts > 0 || 0 === ts)
            for (const ks of this._scene.meshes) ks._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new ks.e, this.onAfterRenderObservable = new ks.e, this.onBeforeRenderingManagerRenderObservable = new ks.e, this.onAfterRenderingManagerRenderObservable = new ks.e, this.onInitRenderingObservable = new ks.e, this.onFinishRenderingObservable = new ks.e, this.onFastPathRenderObservable = new ks.e, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new qs.d(256), this._activeBoundingBoxes = new qs.d(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ss, this._scene = Cs, this._engine = this._scene.zH(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...ts
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new ps.e(Cs), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ss of this._scene.lights) ss.getTypeID() === fs.d.LIGHTTYPEID_CLUSTERED_CONTAINER && ss.isSupported && ss._updateBatches(this.activeCamera).render()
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
      _createSceneUBO(ss, Cs) {
        const ts = this._scene.zH(),
          ks = new hs.e(ts, void 0, Cs, ss, void 0, !1);
        return ks.addUniform("viewProjection", 16), Cs && ks.addUniform("viewProjectionR", 16), ks.addUniform("view", 16), ks.addUniform("projection", 16), ks.addUniform("vEyePosition", 4), ks.addUniform("inverseProjection", 16), ks
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ss = this._engine._currentRenderTarget,
          Cs = !(!ss || !ss.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ss = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ss} for ${this.name}`, Cs)), this._sceneUBOIsMultiview.push(Cs)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Cs && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Cs), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Cs);
        const ts = this._sceneUBOs[this._currentSceneUBOIndex++];
        return ts.unbindEffect(), ts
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
      isReadyForRendering(ss, Cs) {
        this.prepareRenderList(), this.initRender(ss, Cs);
        const ts = this._checkReadiness();
        return this.finishRender(), ts
      }
      prepareRenderList() {
        const ss = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Cs = 0; Cs < this._waitingRenderList.length; Cs++) {
              const ts = this._waitingRenderList[Cs],
                ks = ss.getMeshById(ts);
              ks && this.renderList.push(ks)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ss = this._scene.meshes;
          for (let Cs = 0; Cs < ss.length; Cs++) {
            const ts = ss[Cs];
            this.renderListPredicate(ts) && this.renderList.push(ts)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ss, Cs) {
        const ts = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), ts && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(ts.getViewMatrix(), ts.getProjectionMatrix(!0)), this._scene._activeCamera = ts, this._engine.setViewport(ts.rigParent ? ts.rigParent.viewport : ts.viewport, ss, Cs)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ss = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ss.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ss._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ss.activeCamera && ss.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ss.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ss], this.onBeforeRenderObservable.notifyObservers(ss);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ss);
        else {
          const Cs = this._prepareRenderingManager(ss),
            ts = this._scene.getOutlineRenderer?.(),
            ks = ts?.enabled;
          ts && (ts.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ss), this._renderingManager.render(this.customRenderFunction, Cs, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ss), ts && (ts.enabled = ks)
        }
        Cs || this.onAfterRenderObservable.notifyObservers(ss), this._engine.currentRenderPassId = ts
      }
      _checkReadiness() {
        const ss = this._scene,
          Cs = this._engine.currentRenderPassId;
        let ts = !0;
        ss.getViewMatrix() || ss.updateTransformMatrix();
        const ks = this.options.numPasses;
        for (let os = 0; os < ks && ts; os++) {
          const Cs = this.renderList ? this.renderList : ss.frameGraph ? ss.meshes : ss.getActiveMeshes().data,
            Es = this.renderList || ss.frameGraph ? Cs.length : ss.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[os], this.onBeforeRenderObservable.notifyObservers(os);
          let Ps = null,
            Os = Es;
          this.getCustomRenderList && (Ps = this.getCustomRenderList(os, Cs, Es), Ps && (Os = Ps.length)), Ps || (Ps = Cs), this.options.doNotChangeAspectRatio || ss.updateTransformMatrix(!0);
          for (let ss = 0; ss < Os && ts; ++ss) {
            const Cs = Ps[ss];
            if (!Cs.isEnabled() || Cs.isBlocked || !Cs.isVisible || !Cs.sK) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Cs, this.refreshRate, !0)) {
                ts = !1;
                continue
              }
            } else if (!Cs.isReady(!0)) {
              ts = !1;
              continue
            }
            let ks = Cs._edgesRenderer,
              os = Cs.hasThinInstances;
            if (Cs.kN) {
              const ss = Cs.jps;
              ss.edgesShareWithInstances && ss._edgesRenderer?.isEnabled && (ks = ss._edgesRenderer, os = !0)
            } else Cs.mps && Cs.edgesShareWithInstances && (os = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && ks?.isEnabled && (ks.isReady(os) || (ts = !1))
          }
          if (this.renderParticles && ss.particlesEnabled) {
            const Cs = this.particleSystemList || ss.zK;
            for (const ss of Cs) ss.isReady() || (ts = !1)
          }
          if (this.renderSprites && ss.spritesEnabled) {
            const Cs = this.spriteManagerList || ss.spriteManagers;
            if (Cs)
              for (const ks of Cs) ss.activeCamera && 0 === (ks.layerMask & ss.activeCamera.layerMask) || ks.isReady && !ks.isReady() && (ts = !1)
          }
          this.onAfterRenderObservable.notifyObservers(os), ks > 1 && (ss.incrementRenderId(), ss.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Cs, ts
      }
      _prepareRenderingManager() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = this._scene;
        let ks, os, Es = null;
        const Ps = this.renderList ? this.renderList : ts.frameGraph ? ts.meshes : ts.getActiveMeshes().data,
          Os = this.renderList || ts.frameGraph ? Ps.length : ts.getActiveMeshes().length;
        if (this.getCustomRenderList && (Es = this.getCustomRenderList(ss, Ps, Os)), Es) ks = Es.length, os = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Cs && !this._engine.isWebGPU) return Ps;
          this._defaultRenderListPrepared = !0, Es = Ps, ks = Os, os = !this.renderList || this.forceLayerMaskCheck
        }
        const zs = ts.activeCamera,
          hs = this.cameraForLOD ?? zs,
          ps = ts.getBoundingBoxRenderer?.();
        if (ts._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && ps) {
            ps.reset();
            for (let ss = 0; ss < this._activeBoundingBoxes.length; ss++) {
              const Cs = this._activeBoundingBoxes.data[ss];
              ps.renderList.push(Cs)
            }
          }
          return Es
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), ps && ps.reset(), this.renderMeshes) {
          const ss = ts.getRenderId(),
            Cs = ts.getFrameId();
          for (let Ps = 0; Ps < ks; Ps++) {
            const ks = Es[Ps];
            if (ks && !ks.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(ks, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!ks.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Es, Ps;
              if (hs) {
                const ss = ks._internalAbstractMeshDataInfo._currentLOD.get(hs);
                ss && ss[1] === Cs ? Es = ss[0] : (Es = ts.customLODSelector ? ts.customLODSelector(ks, hs) : ks.getLOD(hs), ss ? (ss[0] = Es, ss[1] = Cs) : ks._internalAbstractMeshDataInfo._currentLOD.set(hs, [Es, Cs]))
              } else Es = ks;
              if (!Es) continue;
              if (Es !== ks && 0 !== Es.billboardMode && Es.computeWorldMatrix(), Es._preActivateForIntermediateRendering(ss), Ps = !(!os || !zs) && 0 === (ks.layerMask & zs.layerMask), ks.isEnabled() && ks.isVisible && ks.sK && !Ps) {
                if (this._activeMeshes.push(ks), Es._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Es !== ks && Es._activate(ss, !0), this.enableBoundingBoxRendering && ps && ps._preActiveMesh(ks), ks._activate(ss, !0) && ks.sK.length) {
                  ks.kN ? ks._internalAbstractMeshDataInfo._actAsRegularMesh && (Es = ks) : Es._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Es._internalAbstractMeshDataInfo._isActiveIntermediate = !0, ts._prepareSkeleton(Es);
                  for (let ss = 0; ss < Es.sK.length; ss++) {
                    const Cs = Es.sK[ss];
                    this.enableBoundingBoxRendering && ps && ps._evaluateSubMesh(ks, Cs), this._renderingManager.dispatch(Cs, Es)
                  }
                }
                ks._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && ps && Cs)
          for (let xs = 0; xs < ps.renderList.length; xs++) {
            const ss = ps.renderList.data[xs];
            this._activeBoundingBoxes.push(ss)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ss = this.particleSystemList || ts.zK;
          for (let Cs = 0; Cs < ss.length; Cs++) {
            const ts = ss[Cs],
              ks = ts.emitter;
            ts.isStarted() && ks && (!ks.position || ks.isEnabled()) && this._renderingManager.dispatchParticles(ts)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Es
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ss, Cs, ts, ks)
      }
      setRenderingAutoClearDepthStencil(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ss, Cs, ts, ks), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ss = new Hs(this.name, this._scene, this.options);
        return this.renderList && (ss.renderList = this.renderList.slice(0)), ss
      }
      dispose() {
        const ss = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Cs = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let ts = 0; ts < Cs; ts++) {
          const Cs = ss[ts];
          Cs && void 0 !== Cs.getMaterialForRenderPass(this.renderPassId) && Cs.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const ts of this._sceneUBOs) ts.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === Hs.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Hs.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    Hs.REFRESHRATE_RENDER_ONCE = 0, Hs.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Hs.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Ts = ts(43468);
    class Ms extends Es.f {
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
      setMaterialForRendering(ss, Cs) {
        this._objectRenderer.setMaterialForRendering(ss, Cs)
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
        const Cs = this.JY();
        Cs && Cs.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ss, Cs, ts) {
        let Ps, Os, hs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ps = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          xs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ds = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          qs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Es.f.TRILINEAR_SAMPLINGMODE,
          fs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Ts = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Ms = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          ws = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Xs = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          As = arguments.length > 13 ? arguments[13] : void 0,
          Ss = arguments.length > 14 ? arguments[14] : void 0,
          us = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          ns = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          vs = !0,
          ls = !1;
        if ("object" === typeof hs) {
          const ss = hs;
          hs = !!ss.generateMipMaps, ps = ss.doNotChangeAspectRatio ?? !0, xs = ss.type ?? 0, Ds = !!ss.isCube, qs = ss.samplingMode ?? Es.f.TRILINEAR_SAMPLINGMODE, fs = ss.generateDepthBuffer ?? !0, Ts = !!ss.generateStencilBuffer, Ms = !!ss.isMulti, ws = ss.format ?? 5, Xs = !!ss.delayAllocation, As = ss.samples, Ss = ss.creationFlags, us = !!ss.noColorAttachment, ns = !!ss.useSRGBBuffer, Ps = ss.colorAttachment, vs = ss.gammaSpace ?? vs, Os = ss.existingObjectRenderer, ls = !!ss.enableClusteredLights
        }
        if (super(null, ts, !hs, void 0, qs, void 0, void 0, void 0, void 0, ws), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new ks.e, this.onAfterUnbindObservable = new ks.e, this.onClearObservable = new ks.e, this.onResizeObservable = new ks.e, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = os.r.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(ts = this.JY())) return;
        const Vs = this.JY().zH();
        this._gammaSpace = vs, this._coordinatesMode = Es.f.PROJECTION_MODE, this.name = ss, this.isRenderTarget = !0, this._initialSizeParameter = Cs, this._dontDisposeObjectRenderer = !!Os, this._processSizeParameter(Cs), this._objectRenderer = Os ?? new Hs(ss, ts, {
          numPasses: Ds ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: ps,
          enableClusteredLights: ls
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ss = this._scene;
          if (!this._disableEngineStages)
            for (const Cs of ss._beforeRenderTargetClearStage) Cs.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Vs) : this.skipInitialClear || Vs.clear(this.clearColor ?? ss.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ss.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Cs of ss._beforeRenderTargetDrawStage) Cs.action(this, this._currentFaceIndex, this._currentLayer);
          Vs._debugPushGroup && Vs._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Vs._debugPopGroup && Vs._debugPopGroup(), !this._disableEngineStages)
            for (const Cs of this._scene._afterRenderTargetDrawStage) Cs.action(this, this._currentFaceIndex, this._currentLayer);
          const ss = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Cs of this._scene._afterRenderTargetPostProcessStage) Cs.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ss), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Vs) : zs.e.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Vs) : this.skipInitialClear || Vs.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Vs.onResizeObservable.add((() => {})), this._generateMipMaps = !!hs, this._doNotChangeAspectRatio = ps, Ms || (this._renderTargetOptions = {
          generateMipMaps: hs,
          type: xs,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: fs,
          generateStencilBuffer: Ts,
          samples: As,
          creationFlags: Ss,
          noColorAttachment: us,
          useSRGBBuffer: ns,
          colorAttachment: Ps,
          label: this.name
        }, this.samplingMode === Es.f.NEAREST_SAMPLINGMODE && (this.wrapU = Es.f.CLAMP_ADDRESSMODE, this.wrapV = Es.f.CLAMP_ADDRESSMODE), Xs || (Ds ? (this._renderTarget = ts.zH().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Es.f.INVCUBIC_MODE, this._textureMatrix = os.b.Identity()) : this._renderTarget = ts.zH().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== As && (this.samples = As)))
      }
      createDepthStencilTexture() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Es = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ss, Cs, ts, ks, os, Es)
      }
      _processSizeParameter(ss) {
        if (ss.ratio) {
          this._sizeRatio = ss.ratio;
          const Cs = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Cs.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Cs.getRenderHeight(), this._sizeRatio)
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
          const ss = this.JY();
          if (!ss) return;
          this._postProcessManager = new Ps.c(ss), this._postProcesses = new Array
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
        const Cs = this._postProcesses.indexOf(ss); - 1 !== Cs && (this._postProcesses.splice(Cs, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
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
        const Cs = this._size.depth;
        return Cs || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ss) {
        const Cs = Math.max(1, this.getRenderSize() * ss);
        this.resize(Cs)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ss) {
        const Cs = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const ts = this.JY();
        ts && (this._processSizeParameter(ss), this._renderTarget = Cs ? ts.zH().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : ts.zH().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ss, Cs)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => ts(56713))).then((ss => this._dumpTools = ss))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ss = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ss
      }
      _render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = this.JY();
        if (!ts) return;
        void 0 !== this.useCameraPostProcesses && (ss = this.useCameraPostProcesses);
        const ks = ts.zH();
        if (ks._debugPushGroup && ks._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let os = 0; os < 6; os++) this._renderToTarget(os, ss, Cs), ts.incrementRenderId(), ts.resetCachedMaterial();
          else this._renderToTarget(0, ss, Cs);
        else
          for (let os = 0; os < this.getRenderLayers(); os++) this._renderToTarget(0, ss, Cs, os), ts.incrementRenderId(), ts.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ks._debugPopGroup && ks._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ss, Cs) {
        const ts = ss * Cs,
          ks = (0, Os.k)(ts + 16384 / (128 + ts));
        return Math.min((0, Os.c)(ss), ks)
      }
      _bindFrameBuffer() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ts = this.JY();
        if (!ts) return;
        const ks = ts.zH();
        this._renderTarget && ks.bindFramebuffer(this._renderTarget, this.isCube ? ss : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Cs)
      }
      _unbindFrameBuffer(ss, Cs) {
        this._renderTarget && ss.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Cs)
        }))
      }
      _prepareFrame(ss, Cs, ts, ks) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Cs, ts) : ks && ss.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Cs, ts)
      }
      _renderToTarget(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const os = this.JY();
        if (!os) return;
        const Es = os.zH();
        this._currentFaceIndex = ss, this._currentLayer = ks, this._currentUseCameraPostProcess = Cs, this._currentDumpForDebug = ts, this._prepareFrame(os, ss, ks, Cs), this._objectRenderer.render(ss + ks, !0), this._unbindFrameBuffer(Es, ss), this._texture && this.isCube && 5 === ss && Es.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ss, Cs, ts, ks)
      }
      setRenderingAutoClearDepthStencil(ss, Cs) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ss, Cs)
      }
      clone() {
        const ss = this.getSize(),
          Cs = new Ms(this.name, ss, this.JY(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Cs.hasAlpha = this.hasAlpha, Cs.level = this.level, Cs.coordinatesMode = this.coordinatesMode, this.renderList && (Cs.renderList = this.renderList.slice(0)), Cs
      }
      serialize() {
        if (!this.name) return null;
        const ss = super.serialize();
        if (ss.renderTargetSize = this.getRenderSize(), ss.renderList = [], this.renderList)
          for (let Cs = 0; Cs < this.renderList.length; Cs++) ss.renderList.push(this.renderList[Cs].id);
        return ss
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.JY().zH().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ss = this.JY();
        if (!ss) return;
        let Cs = ss.customRenderTargets.indexOf(this);
        Cs >= 0 && ss.customRenderTargets.splice(Cs, 1);
        for (const ts of ss.cameras) Cs = ts.customRenderTargets.indexOf(this), Cs >= 0 && ts.customRenderTargets.splice(Cs, 1);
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
    Ms.REFRESHRATE_RENDER_ONCE = Hs.REFRESHRATE_RENDER_ONCE, Ms.REFRESHRATE_RENDER_ONEVERYFRAME = Hs.REFRESHRATE_RENDER_ONEVERYFRAME, Ms.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Hs.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Ms.prototype, "noPrePassRenderer") || Object.defineProperty(Ms.prototype, "noPrePassRenderer", (0, Ts.g)("RenderTargetTexture", "noPrePassRenderer"))
  },
  56683: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => hs,
      c: () => ps
    });
    var ks = ts(43716),
      os = ts(41185),
      Es = ts(40199),
      Ps = ts(43435),
      Os = ts(43875);
    const zs = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class hs {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zs;
        this._fullscreenViewport = new os.c(0, 0, 1, 1);
        const ts = Cs.positions ?? zs.positions,
          Es = Cs.indices ?? zs.indices;
        this.engine = ss, this._vertexBuffers = {
          [ks.m.PositionKind]: new ks.m(ss, ts, ks.m.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ss.createIndexBuffer(Es), this._indexBufferLength = Es.length, this._onContextRestoredObserver = ss.OH.add((() => {
          this._indexBuffer = ss.createIndexBuffer(Es);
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Cs, this.engine.stencilState.stencilTest = ts, this.engine.enableEffect(ss.drawWrapper), this.bindBuffers(ss.effect), ss.onApplyObservable.notifyObservers({})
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ss.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const ts = null === Cs ? null : this._isRenderTargetTexture(Cs) ? Cs.renderTarget : Cs;
        ts && this.engine.bindFramebuffer(ts), this.applyEffectWrapper(ss), this.draw(), ts && this.engine.unBindFramebuffer(ts), this.restoreStates()
      }
      dispose() {
        const ss = this._vertexBuffers[ks.m.PositionKind];
        ss && (ss.dispose(), delete this._vertexBuffers[ks.m.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.OH.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class ps {
      static RegisterShaderCodeProcessing(ss, Cs) {
        Cs ? ps._CustomShaderCodeProcessing[ss ?? ""] = Cs : delete ps._CustomShaderCodeProcessing[ss ?? ""]
      }
      static _GetShaderCodeProcessing(ss) {
        return ps._CustomShaderCodeProcessing[ss] ?? ps._CustomShaderCodeProcessing[""]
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
        this.alphaMode = 0, this.onEffectCreatedObservable = new Es.e(void 0, !0), this.onApplyObservable = new Es.e, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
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
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.OH.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Os.e(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Cs = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Cs, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ks = arguments.length > 2 ? arguments[2] : void 0,
          os = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, os && this._importPromises.push(...os);
        const Es = this.options.engine.isWebGPU && !ps.ForceGLSL;
        this._gatherImports(Es, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Es && this._webGPUReady ? ts.e(716).then((() => ts(67313))) : ts.e(705).then((() => ts(67160)))), void 0 !== ks && ks(Es, this._importPromises), Es && this._webGPUReady && (this.options.shaderLanguage = 1), ss || this.updateEffect(Cs)
      }
      updateEffect() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ks = arguments.length > 3 ? arguments[3] : void 0,
          os = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 ? arguments[5] : void 0,
          Os = arguments.length > 6 ? arguments[6] : void 0,
          zs = arguments.length > 7 ? arguments[7] : void 0;
        const hs = ps._GetShaderCodeProcessing(this.name);
        if (hs?.defineCustomBindings) {
          const ks = Cs?.slice() ?? [];
          ks.push(...this.options.uniforms);
          const os = ts?.slice() ?? [];
          os.push(...this.options.samplers), ss = hs.defineCustomBindings(this.name, ss, ks, os), Cs = ks, ts = os
        }
        this.options.defines = ss || "";
        const xs = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let Ds;
        Ds = this.options.extraInitializationsAsync ? async () => {
          await (xs?.()), await this.options.extraInitializationsAsync()
        }: xs, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Os ?? this._shaderPath.vertex,
          fragment: zs ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Cs || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: ts || this.options.samplers,
          defines: null !== ss ? ss : "",
          fallbacks: null,
          onCompiled: os ?? this.options.onCompiled,
          onError: Es ?? null,
          indexParameters: ks || this.options.indexParameters,
          processCodeAfterIncludes: hs?.processCodeAfterIncludes ? (ss, Cs) => hs.processCodeAfterIncludes(this.name, ss, Cs) : null,
          processFinalCode: hs?.processFinalCode ? (ss, Cs) => hs.processFinalCode(this.name, ss, Cs) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: Ds
        }, this.options.engine) : this._drawWrapper.effect = new Ps.d(this._shaderPath, this.options.attributeNames, Cs || this.options.uniforms, ts || this.options.samplerNames, this.options.engine, ss, void 0, os || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, Ds), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ss && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), ps._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.zH().OH.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    ps.ForceGLSL = !1, ps._CustomShaderCodeProcessing = {}
  },
  56713: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      Dispose: () => ws,
      DumpData: () => Ms,
      DumpDataAsync: () => Ts,
      DumpFramebuffer: () => Hs,
      DumpTools: () => Xs,
      EncodeImageAsync: () => fs,
      RegisterDumpTools: () => Ss
    });
    var ks = ts(43585),
      os = ts(56683),
      Es = ts(43686),
      Ps = ts(40206),
      Os = ts(40194),
      zs = ts(41872),
      hs = ts(43652),
      ps = ts(43588);
    let xs = null;
    async function Ds() {
      return xs || (xs = async function() {
        const ss = Os.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ss instanceof OffscreenCanvas && zs.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Cs
        } = await Promise.resolve().then((() => ts(43433)));
        if (!Cs.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const ks = new Cs(ss, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Os.e.Instances.pop(), Os.e.OnEnginesDisposedObservable.add((ss => {
          ks && ss !== ks && !ks.gR && 0 === Os.e.Instances.length && ws()
        })), ks.getCaps().parallelShaderCompile = void 0;
        const Es = new os.b(ks),
          {
            passPixelShader: Ps
          } = await ts.e(724).then((() => ts(67353))),
          hs = new os.c({
            engine: ks,
            name: Ps.name,
            fragmentShader: Ps.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ss,
          dumpEngine: {
            engine: ks,
            renderer: Es,
            wrapper: hs
          }
        }
      }()), await xs
    }
    let qs = (() => {
      var ss;
      let Cs, ts = [];
      return ss = class {
        static async EncodeImageAsync(ss, Cs, ts, ks, os, Ps) {
          const Os = await Ds(),
            zs = Os.dumpEngine;
          zs.engine.setSize(Cs, ts, !0);
          const hs = zs.engine.createRawTexture(ss, Cs, ts, 5, !1, !os, 1);
          return zs.renderer.setViewport(), zs.renderer.applyEffectWrapper(zs.wrapper), zs.wrapper.effect._bindTexture("textureSampler", hs), zs.renderer.draw(), hs.dispose(), await new Promise(((ss, Cs) => {
            Es.h.ToBlob(Os.canvas, (ts => {
              ts ? ss(ts) : Cs(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), ks, Ps)
          }))
        }
      }, (() => {
        const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [ps.d], (0, ks.h)(ss, null, Cs, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ss => "EncodeImageAsync" in ss,
            get: ss => ss.EncodeImageAsync
          },
          metadata: os
        }, null, ts), os && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: os
        }), (0, ks.k)(ss, ts)
      })(), ss
    })();
    const fs = qs.EncodeImageAsync;
    async function Hs(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Es = arguments.length > 5 ? arguments[5] : void 0,
        Ps = arguments.length > 6 ? arguments[6] : void 0;
      const Os = await ts.readPixels(0, 0, ss, Cs);
      Ms(ss, Cs, new Uint8Array(Os.buffer), ks, os, Es, !0, void 0, Ps)
    }
    async function Ts(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        os = arguments.length > 4 ? arguments[4] : void 0,
        Os = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        xs = arguments.length > 7 ? arguments[7] : void 0;
      if (ts instanceof Float32Array) {
        const ss = new Uint8Array(ts.length);
        let Cs = ts.length;
        for (; Cs--;) {
          const ks = ts[Cs];
          ss[Cs] = Math.round(255 * (0, Ps.Clamp)(ks))
        }
        ts = ss
      }
      const Ds = await qs.EncodeImageAsync(ts, ss, Cs, ks, Os, xs);
      void 0 !== os && Es.h.DownloadBlob(Ds, os), Ds.type !== ks && zs.e.Warn(`DumpData: The requested mimeType '${ks}' is not supported. The result has mimeType '${Ds.type}' instead.`);
      const fs = await Ds.arrayBuffer();
      return ps ? fs : `data:${ks};base64,${(0,hs.i)(fs)}`
    }

    function Ms(ss, Cs, ts, ks) {
      let os = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== os || ks || (os = ""), Ts(ss, Cs, ts, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", os, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ss => {
        ks && ks(ss)
      }))
    }

    function ws() {
      xs && (xs?.then((ss => {
        ss.canvas instanceof HTMLCanvasElement && ss.canvas.remove(), ss.dumpEngine && (ss.dumpEngine.engine.dispose(), ss.dumpEngine.renderer.dispose(), ss.dumpEngine.wrapper.dispose())
      })), xs = null)
    }
    const Xs = {
      DumpData: Ms,
      DumpDataAsync: Ts,
      DumpFramebuffer: Hs,
      Dispose: ws
    };
    let As = !1;

    function Ss() {
      if (As) return;
      As = !0;
      Es.h.DumpData = Ms, Es.h.DumpDataAsync = Ts, Es.h.DumpFramebuffer = Hs
    }
  },
  56694: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => qs,
      g: () => fs,
      i: () => Hs
    });
    var ks = ts(44036),
      os = ts(56701),
      Es = ts(43585),
      Ps = ts(56679),
      Os = ts(43608),
      zs = ts(56705),
      hs = ts(43588);
    class ps extends Ps.d {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(ss, Cs) {
        let ts = arguments.length > 4 ? arguments[4] : void 0;
        const ks = {
          size: "number" === typeof Cs ? Cs : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: ts,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...Cs
        };
        super(ss, zs.e.FragmentUrl, {
          effectWrapper: "number" !== typeof Cs && Cs.effectWrapper ? void 0 : new zs.e(ss, ts, ks),
          ...ks
        })
      }
      static _Parse(ss, Cs, ts, ks) {
        return Os.c.Parse((() => new ps(ss.name, ss.options, Cs, ss.renderTargetSamplingMode, ss._engine, ss.reusable)), ss, ts, ks)
      }
    }(() => {
      var ss;
      let Cs, ts = Ps.d,
        ks = [];
      ss = class extends ts {
        get face() {
          return this._effectWrapper.face
        }
        set face(ss) {
          this._effectWrapper.face = ss
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ss, Cs) {
          let ts = arguments.length > 4 ? arguments[4] : void 0;
          const os = {
            size: "number" === typeof Cs ? Cs : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: ts,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Cs
          };
          super(ss, zs.e.FragmentUrl, {
            effectWrapper: "number" !== typeof Cs && Cs.effectWrapper ? void 0 : new zs.c(ss, ts, os),
            ...os
          }), (0, Es.k)(this, ks)
        }
        static _Parse(Cs, ts, ks, os) {
          return Os.c.Parse((() => new ss(Cs.name, Cs.options, ts, Cs.renderTargetSamplingMode, Cs._engine, Cs.reusable)), Cs, ks, os)
        }
      }, (() => {
        const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(ts[Symbol.metadata] ?? null) : void 0;
        Cs = [(0, hs.C)()], (0, Es.h)(ss, null, Cs, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ss => "face" in ss,
            get: ss => ss.face
          },
          metadata: os
        }, null, ks), os && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: os
        })
      })()
    })();
    var xs = ts(40206),
      Ds = ts(43664);

    function qs(ss, Cs, ts, ks, os, Es, Os, zs) {
      const hs = Cs.zH();
      return Cs.isReady = !1, os = os ?? Cs.samplingMode, ks = ks ?? Cs.type, Es = Es ?? Cs.format, Os = Os ?? Cs.width, zs = zs ?? Cs.height, -1 === ks && (ks = 0), new Promise((ps => {
        const xs = new Ps.d("postprocess", ss, null, null, 1, null, os, hs, !1, void 0, ks, void 0, null, !1, Es);
        xs.externalTextureSamplerBinding = !0;
        const Ds = hs.createRenderTargetTexture({
          width: Os,
          height: zs
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: os,
          type: ks,
          format: Es
        });
        xs.onEffectCreatedObservable.addOnce((ss => {
          ss.executeWhenCompiled((() => {
            xs.onApply = ss => {
              ss._bindTexture("textureSampler", Cs), ss.setFloat2("scale", 1, 1)
            }, ts.postProcessManager.directRender([xs], Ds, !0), hs.restoreDefaultFramebuffer(), hs._releaseTexture(Cs), xs && xs.dispose(), Ds._swapAndDie(Cs), Cs.type = ks, Cs.format = 5, Cs.isReady = !0, ps(Cs)
          }))
        }))
      }))
    }
    async function fs(ss, Cs, Es) {
      let Os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        zs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        hs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(ss) {
        if (ss.isReady()) return;
        if (ss.loadingError) throw new Error(ss.errorObject?.message || `Texture ${ss.name} errored while loading.`);
        const Cs = ss.onLoadObservable;
        if (Cs) return await new Promise((ss => Cs.addOnce((() => ss()))));
        const ts = ss._texture?.onLoadedObservable;
        if (ts) return await new Promise((ss => ts.addOnce((() => ss()))));
        throw new Error(`Cannot determine readiness of texture ${ss.name}.`)
      }(ss);
      const Ds = ss.getInternalTexture(),
        qs = ss.is3D || !!Ds?.is3D,
        {
          width: fs,
          height: Hs
        } = ss.getSize(),
        Ts = Cs ?? fs,
        Ms = Es ?? Hs;
      if (hs || qs || function(ss) {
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
        }(ss.textureFormat) || Ts !== fs || Ms !== Hs) {
        if (ss.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${hs?"RTT":"compression"} is not supported.`);
        return await async function(ss, Cs, Es, Os, zs) {
          let hs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const ps = ss.JY(),
            xs = ps.zH(),
            Ds = ss.getInternalTexture(),
            qs = ss.is3D || !!Ds?.is3D;
          let fs;
          if (xs.isWebGPU ? qs ? await ts.e(720).then((() => ts(67337))) : ss.isCube ? await ts.e(721).then((() => ts(67339))) : await ts.e(722).then((() => ts(67343))) : qs ? await ts.e(717).then((() => ts(67323))) : ss.isCube ? await ts.e(718).then((() => ts(67331))) : await ts.e(719).then((() => ts(67335))), qs) fs = new Ps.d("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: ks.f.NEAREST_NEAREST_MIPNEAREST,
            engine: xs,
            shaderLanguage: xs.isWebGPU ? 1 : 0
          });
          else if (ss.isCube) {
            const ss = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            fs = new Ps.d("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: ks.f.NEAREST_NEAREST_MIPNEAREST,
              engine: xs,
              defines: ss[Os],
              shaderLanguage: xs.isWebGPU ? 1 : 0
            })
          } else fs = new Ps.d("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: ks.f.NEAREST_NEAREST_MIPNEAREST,
            engine: xs,
            shaderLanguage: xs.isWebGPU ? 1 : 0
          });
          await new Promise((ss => {
            fs.onEffectCreatedObservable.addOnce((Cs => {
              Cs.executeWhenCompiled((() => {
                ss(0)
              }))
            }))
          }));
          const Hs = new os.b("temp", {
            width: Cs,
            height: Es
          }, ps, !1);
          fs.onApply = function(Cs) {
            Cs.setTexture("textureSampler", ss), Cs.setFloat("lod", zs), Cs.setInt("gamma", ss.gammaSpace ? 1 : 0), qs && Cs.setFloat("slice", hs)
          };
          try {
            if (Hs.renderTarget && Ds) {
              const ts = Ds.samplingMode;
              0 !== zs ? ss.updateSamplingMode(ks.f.NEAREST_NEAREST_MIPNEAREST) : ss.updateSamplingMode(ks.f.NEAREST_NEAREST), ps.postProcessManager.directRender([fs], Hs.renderTarget, !0), ss.updateSamplingMode(ts);
              const os = await xs.readPixels(0, 0, Cs, Es),
                Ps = new Uint8Array(os.buffer, os.byteOffset, os.byteLength);
              return xs.unBindFramebuffer(Hs.renderTarget), Ps
            }
            throw Error("Render to texture failed.")
          } finally {
            Hs.dispose(), fs.dispose()
          }
        }(ss, Ts, Ms, Os, zs, ps)
      }
      let ws = await ss.readPixels(Os, zs);
      if (!ws) throw new Error(`Failed to read pixels from texture ${ss.name}.`);
      if (ws instanceof Float32Array) {
        const ss = new Uint8Array(ws.length);
        let Cs = ws.length;
        for (; Cs--;) {
          const ts = ws[Cs];
          ss[Cs] = Math.round(255 * (0, xs.Clamp)(ts))
        }
        ws = ss
      }
      const Xs = Ts * Ms,
        As = 4 * Xs;
      if (ws.length !== As) {
        const ss = 0 === Xs ? 0 : ws.length / Xs;
        if (1 === ss || 2 === ss || 3 === ss) {
          const Cs = new Uint8Array(As);
          for (let ts = 0, ks = 0, os = 0; ts < Xs; ts++, os += 4) {
            const ts = ws[ks++];
            if (1 === ss) {
              Cs[os] = ts, Cs[os + 1] = ts, Cs[os + 2] = ts, Cs[os + 3] = 255;
              continue
            }
            const Es = ws[ks++];
            2 !== ss ? (Cs[os] = ts, Cs[os + 1] = Es, Cs[os + 2] = ws[ks++], Cs[os + 3] = 255) : (Cs[os] = ts, Cs[os + 1] = Es, Cs[os + 2] = 0, Cs[os + 3] = 255)
          }
          return Cs
        }
      }
      return ws
    }
    const Hs = {
      CreateResizedCopy: function(ss, Cs, ts) {
        let Es = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Ps = ss.JY(),
          Os = Ps.zH(),
          zs = new os.b("resized" + ss.name, {
            width: Cs,
            height: ts
          }, Ps, !ss.noMipmap, !0, ss._texture.type, !1, ss.samplingMode, !1);
        zs.wrapU = ss.wrapU, zs.wrapV = ss.wrapV, zs.uOffset = ss.uOffset, zs.vOffset = ss.vOffset, zs.uScale = ss.uScale, zs.vScale = ss.vScale, zs.uAng = ss.uAng, zs.vAng = ss.vAng, zs.wAng = ss.wAng, zs.coordinatesIndex = ss.coordinatesIndex, zs.level = ss.level, zs.anisotropicFilteringLevel = ss.anisotropicFilteringLevel, zs._texture.isReady = !1, ss.wrapU = ks.f.CLAMP_ADDRESSMODE, ss.wrapV = ks.f.CLAMP_ADDRESSMODE;
        const hs = new ps("pass", 1, null, Es ? ks.f.BILINEAR_SAMPLINGMODE : ks.f.NEAREST_SAMPLINGMODE, Os, !1, 0);
        return hs.externalTextureSamplerBinding = !0, hs.onEffectCreatedObservable.addOnce((Cs => {
          Cs.executeWhenCompiled((() => {
            hs.onApply = function(Cs) {
              Cs.setTexture("textureSampler", ss)
            };
            const Cs = zs.renderTarget;
            Cs && (Ps.postProcessManager.directRender([hs], Cs), Os.unBindFramebuffer(Cs), zs.disposeFramebufferObjects(), hs.dispose(), zs.getInternalTexture().isReady = !0)
          }))
        })), zs
      },
      ApplyPostProcess: qs,
      ToHalfFloat: Ds.j,
      FromHalfFloat: Ds.d,
      GetTextureDataAsync: fs
    }
  },
  56679: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => fs
    });
    var ks = ts(43585),
      os = ts(43692),
      Es = ts(40199),
      Ps = ts(40170),
      Os = ts(43435),
      zs = ts(43588),
      hs = ts(43608),
      ps = ts(40220),
      xs = ts(43484),
      Ds = ts(43524),
      qs = ts(56683);
    let fs = (() => {
        var ss;
        let Cs, Os, xs, fs, Hs, Ms, ws, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as = [],
          Fs = [],
          Bs = [],
          bs = [],
          cs = [],
          Ks = [],
          Rs = [],
          Ls = [],
          gs = [],
          Us = [],
          ys = [],
          Ws = [],
          is = [],
          rs = [],
          Zs = [],
          Qs = [],
          Is = [],
          Ys = [],
          ds = [],
          es = [],
          Ns = [],
          ms = [],
          sC = [],
          CC = [],
          tC = [],
          kC = [],
          oC = [],
          EC = [],
          PC = [];
        return ss = class {
          static get ForceGLSL() {
            return qs.c.ForceGLSL
          }
          static set ForceGLSL(ss) {
            qs.c.ForceGLSL = ss
          }
          static RegisterShaderCodeProcessing(ss, Cs) {
            qs.c.RegisterShaderCodeProcessing(ss, Cs)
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
            return this.cCs
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.Bks(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Cs, ts, Os, zs, hs, ps) {
            let xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              Ds = arguments.length > 7 ? arguments[7] : void 0,
              fs = arguments.length > 8 ? arguments[8] : void 0,
              Hs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Ms = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              ws = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Xs = arguments.length > 12 ? arguments[12] : void 0,
              As = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Ss = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              us = arguments.length > 15 ? arguments[15] : void 0,
              ns = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, ks.k)(this, as), null), this.uniqueId = (0, ks.k)(this, Fs, void 0), this.width = ((0, ks.k)(this, Bs), (0, ks.k)(this, bs, -1)), this.height = ((0, ks.k)(this, cs), (0, ks.k)(this, Ks, -1)), this.nodeMaterialSource = ((0, ks.k)(this, Rs), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, ks.k)(this, Ls, void 0), this.clearColor = ((0, ks.k)(this, gs), (0, ks.k)(this, Us, void 0)), this.autoClear = ((0, ks.k)(this, ys), (0, ks.k)(this, Ws, !0)), this.forceAutoClearInAlphaMode = ((0, ks.k)(this, is), (0, ks.k)(this, rs, !1)), this.alphaConstants = ((0, ks.k)(this, Zs), (0, ks.k)(this, Qs, void 0)), this.animations = ((0, ks.k)(this, Is), []), this.enablePixelPerfectMode = (0, ks.k)(this, Ys, !1), this.forceFullscreenViewport = ((0, ks.k)(this, ds), (0, ks.k)(this, es, !0)), this.inspectableCustomProperties = (0, ks.k)(this, Ns), this.scaleMode = (0, ks.k)(this, ms, 1), this.alwaysForcePOT = ((0, ks.k)(this, sC), (0, ks.k)(this, CC, !1)), this._samples = ((0, ks.k)(this, tC), (0, ks.k)(this, kC, 1)), this.adaptScaleToCurrentViewport = ((0, ks.k)(this, oC), (0, ks.k)(this, EC, !1)), this.doNotSerialize = ((0, ks.k)(this, PC), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new os.d(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Ps.n(1, 1), this._texelSize = Ps.n.Zero(), this.onActivateObservable = new Es.e, this.onSizeChangedObservable = new Es.e, this.onApplyObservable = new Es.e, this.onBeforeRenderObservable = new Es.e, this.onAfterRenderObservable = new Es.e, this.mY = new Es.e, Ts();
            let vs, ls = 1,
              Vs = null;
            if (Os && !Array.isArray(Os)) {
              const ss = Os;
              Os = ss.uniforms ?? null, zs = ss.samplers ?? null, ls = ss.size ?? 1, ps = ss.camera ?? null, xs = ss.samplingMode ?? 1, Ds = ss.engine, fs = ss.reusable, Hs = Array.isArray(ss.defines) ? ss.defines.join("\n") : ss.defines ?? null, Ms = ss.textureType ?? 0, ws = ss.vertexUrl ?? "postprocess", Xs = ss.indexParameters, As = ss.blockCompilation ?? !1, Ss = ss.textureFormat ?? 5, us = ss.shaderLanguage ?? 0, Vs = ss.uniformBuffers ?? null, ns = ss.extraInitializations, vs = ss.effectWrapper
            } else hs && (ls = "number" === typeof hs ? hs : {
              width: hs.width,
              height: hs.height
            });
            if (this._useExistingThinPostProcess = !!vs, this._effectWrapper = vs ?? new qs.c({
                name: Cs,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: ts,
                engine: Ds || ps?.JY().zH(),
                uniforms: Os,
                samplers: zs,
                uniformBuffers: Vs,
                defines: Hs,
                vertexUrl: ws,
                indexParameters: Xs,
                blockCompilation: !0,
                shaderLanguage: us,
                extraInitializations: void 0
              }), this.name = Cs, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != ps ? (this.cCs = ps, this._scene = ps.JY(), ps.attachPostProcess(this), this._engine = this._scene.zH(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : Ds && (this._engine = Ds, this._engine.postProcesses.push(this)), this._options = ls, this.renderTargetSamplingMode = xs || 1, this._reusable = fs || !1, this._textureType = Ms, this._textureFormat = Ss, this._shaderLanguage = us || 0, this._samplers = zs || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = ts, this._vertexUrl = ws, this._parameters = Os || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Vs || [], this._indexParameters = Xs, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Cs = [];
              this._gatherImports(this._engine.isWebGPU && !ss.ForceGLSL, Cs), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(As, Hs, ns, Cs)
            }
          }
          _gatherImports() {
            let ss = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ss.push(Promise.all([ts.e(716).then((() => ts(67313)))])) : ss.push(Promise.all([ts.e(705).then((() => ts(67160)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          zH() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(ss) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ss, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new os.d(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              ks = arguments.length > 3 ? arguments[3] : void 0,
              os = arguments.length > 4 ? arguments[4] : void 0,
              Es = arguments.length > 5 ? arguments[5] : void 0,
              Ps = arguments.length > 6 ? arguments[6] : void 0,
              Os = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ss, Cs, ts, ks, os, Es, Ps, Os), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ss, Cs) {
            let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let os = 0; os < this._textureCache.length; os++)
              if (this._textureCache[os].texture.width === ss.width && this._textureCache[os].texture.height === ss.height && this._textureCache[os].postProcessChannel === ts && this._textureCache[os].texture._generateDepthBuffer === Cs.generateDepthBuffer && this._textureCache[os].texture.samples === Cs.samples) return this._textureCache[os].texture;
            const ks = this._engine.createRenderTargetTexture(ss, Cs);
            return this._textureCache.push({
              texture: ks,
              postProcessChannel: ts,
              lastUsedRenderId: -1
            }), ks
          }
          _flushTextureCache() {
            const ss = this._renderId;
            for (let Cs = this._textureCache.length - 1; Cs >= 0; Cs--)
              if (ss - this._textureCache[Cs].lastUsedRenderId > 100) {
                let ss = !1;
                for (let ts = 0; ts < this._textures.length; ts++)
                  if (this._textures.data[ts] === this._textureCache[Cs].texture) {
                    ss = !0;
                    break
                  } ss || (this._textureCache[Cs].texture.dispose(), this._textureCache.splice(Cs, 1))
              }
          }
          resize(ss, Cs) {
            let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ss, this.height = Cs;
            let Es = null;
            if (ts)
              for (let zs = 0; zs < ts._postProcesses.length; zs++)
                if (null !== ts._postProcesses[zs]) {
                  Es = ts._postProcesses[zs];
                  break
                } const Ps = {
                width: this.width,
                height: this.height
              },
              Os = {
                generateMipMaps: ks,
                generateDepthBuffer: os || Es === this,
                generateStencilBuffer: (os || Es === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Ps, Os, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Ps, Os, 1)), this._texelSize.Bks(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ss;
            if (this._shareOutputWithPostProcess) ss = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ss = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Cs;
              ss = this.inputTexture;
              for (let ts = 0; ts < this._textureCache.length; ts++)
                if (this._textureCache[ts].texture === ss) {
                  Cs = this._textureCache[ts];
                  break
                } Cs && (Cs.lastUsedRenderId = this._renderId)
            }
            return ss
          }
          activate(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              ts = arguments.length > 2 ? arguments[2] : void 0;
            const ks = null === ss || void 0 !== ss.cameraRigMode ? ss || this.cCs : null,
              os = ks?.JY() ?? ss,
              Es = os.zH(),
              Ps = Es.getCaps().maxTextureSize,
              Os = (Cs ? Cs.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              zs = (Cs ? Cs.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let hs = this._options.width || Os,
              ps = this._options.height || zs;
            const xs = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let qs = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ss = Es.currentViewport;
                ss && (hs *= ss.width, ps *= ss.height)
              }(xs || this.alwaysForcePOT) && (this._options.width || (hs = Es.needPOTTextures ? (0, Ds.e)(hs, Ps, this.scaleMode) : hs), this._options.height || (ps = Es.needPOTTextures ? (0, Ds.e)(ps, Ps, this.scaleMode) : ps)), this.width === hs && this.height === ps && (qs = this._getTarget()) || this.resize(hs, ps, ks, xs, ts), this._textures.forEach((ss => {
                ss.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ss, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return qs || (qs = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.Bks(Os / hs, zs / ps), this._engine.bindFramebuffer(qs, 0, Os, zs, this.forceFullscreenViewport)) : (this._scaleRatio.Bks(1, 1), this._engine.bindFramebuffer(qs, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(ks), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : os.clearColor, os._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), qs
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
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.zH().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ss = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ss?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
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
            let Cs;
            if (ss = ss || this.cCs, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Cs = this._parentContainer.postProcesses.indexOf(this), Cs > -1 && this._parentContainer.postProcesses.splice(Cs, 1), this._parentContainer = null), Cs = this._engine.postProcesses.indexOf(this), -1 !== Cs && this._engine.postProcesses.splice(Cs, 1), this.mY.notifyObservers(), ss) {
              if (ss.detachPostProcess(this), Cs = ss._postProcesses.indexOf(this), 0 === Cs && ss._postProcesses.length > 0) {
                const ss = this.cCs._getFirstPostProcess();
                ss && ss.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ss = hs.c.Serialize(this),
              Cs = this.getCamera() || this._scene && this._scene.activeCamera;
            return ss.customType = "BABYLON." + this.getClassName(), ss.cameraId = Cs ? Cs.id : null, ss.reusable = this._reusable, ss.textureType = this._textureType, ss.fragmentUrl = this._fragmentUrl, ss.parameters = this._parameters, ss.samplers = this._samplers, ss.uniformBuffers = this._uniformBuffers, ss.options = this._options, ss.defines = this._postProcessDefines, ss.textureFormat = this._textureFormat, ss.vertexUrl = this._vertexUrl, ss.indexParameters = this._indexParameters, ss
          }
          clone() {
            const Cs = this.serialize();
            Cs._engine = this._engine, Cs.cameraId = null;
            const ts = ss.Parse(Cs, this._scene, "");
            return ts ? (ts.onActivateObservable = this.onActivateObservable.clone(), ts.onSizeChangedObservable = this.onSizeChangedObservable.clone(), ts.onApplyObservable = this.onApplyObservable.clone(), ts.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), ts.onAfterRenderObservable = this.onAfterRenderObservable.clone(), ts._prePassEffectConfiguration = this._prePassEffectConfiguration, ts) : null
          }
          static Parse(ss, Cs, ts) {
            const ks = (0, ps.e)(ss.customType);
            if (!ks || !ks._Parse) return null;
            const os = Cs ? Cs.getCameraById(ss.cameraId) : null;
            return ks._Parse(ss, os, Cs, ts)
          }
          static _Parse(Cs, ts, ks, os) {
            return hs.c.Parse((() => new ss(Cs.name, Cs.fragmentUrl, Cs.parameters, Cs.samplers, Cs.options, ts, Cs.renderTargetSamplingMode, Cs._engine, Cs.reusable, Cs.defines, Cs.textureType, Cs.vertexUrl, Cs.indexParameters, !1, Cs.textureFormat)), Cs, ks, os)
          }
        }, (() => {
          const ts = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Cs = [(0, zs.C)()], Os = [(0, zs.C)()], xs = [(0, zs.C)()], fs = [(0, zs.C)()], Hs = [(0, zs.C)()], Ms = [(0, zs.g)()], ws = [(0, zs.C)()], Xs = [(0, zs.C)()], As = [(0, zs.C)()], Ss = [(0, zs.C)()], us = [(0, zs.C)()], ns = [(0, zs.C)()], vs = [(0, zs.C)()], ls = [(0, zs.C)()], Vs = [(0, zs.C)("samples")], Gs = [(0, zs.C)()], (0, ks.h)(ss, null, Os, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name
            },
            metadata: ts
          }, null, as), (0, ks.h)(ss, null, As, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaMode" in ss,
              get: ss => ss.alphaMode
            },
            metadata: ts
          }, null, as), (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ss => "uniqueId" in ss,
              get: ss => ss.uniqueId,
              set: (ss, Cs) => {
                ss.uniqueId = Cs
              }
            },
            metadata: ts
          }, Fs, Bs), (0, ks.h)(null, null, xs, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ss => "width" in ss,
              get: ss => ss.width,
              set: (ss, Cs) => {
                ss.width = Cs
              }
            },
            metadata: ts
          }, bs, cs), (0, ks.h)(null, null, fs, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ss => "height" in ss,
              get: ss => ss.height,
              set: (ss, Cs) => {
                ss.height = Cs
              }
            },
            metadata: ts
          }, Ks, Rs), (0, ks.h)(null, null, Hs, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "renderTargetSamplingMode" in ss,
              get: ss => ss.renderTargetSamplingMode,
              set: (ss, Cs) => {
                ss.renderTargetSamplingMode = Cs
              }
            },
            metadata: ts
          }, Ls, gs), (0, ks.h)(null, null, Ms, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "clearColor" in ss,
              get: ss => ss.clearColor,
              set: (ss, Cs) => {
                ss.clearColor = Cs
              }
            },
            metadata: ts
          }, Us, ys), (0, ks.h)(null, null, ws, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoClear" in ss,
              get: ss => ss.autoClear,
              set: (ss, Cs) => {
                ss.autoClear = Cs
              }
            },
            metadata: ts
          }, Ws, is), (0, ks.h)(null, null, Xs, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceAutoClearInAlphaMode" in ss,
              get: ss => ss.forceAutoClearInAlphaMode,
              set: (ss, Cs) => {
                ss.forceAutoClearInAlphaMode = Cs
              }
            },
            metadata: ts
          }, rs, Zs), (0, ks.h)(null, null, Ss, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaConstants" in ss,
              get: ss => ss.alphaConstants,
              set: (ss, Cs) => {
                ss.alphaConstants = Cs
              }
            },
            metadata: ts
          }, Qs, Is), (0, ks.h)(null, null, us, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "enablePixelPerfectMode" in ss,
              get: ss => ss.enablePixelPerfectMode,
              set: (ss, Cs) => {
                ss.enablePixelPerfectMode = Cs
              }
            },
            metadata: ts
          }, Ys, ds), (0, ks.h)(null, null, ns, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceFullscreenViewport" in ss,
              get: ss => ss.forceFullscreenViewport,
              set: (ss, Cs) => {
                ss.forceFullscreenViewport = Cs
              }
            },
            metadata: ts
          }, es, Ns), (0, ks.h)(null, null, vs, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "scaleMode" in ss,
              get: ss => ss.scaleMode,
              set: (ss, Cs) => {
                ss.scaleMode = Cs
              }
            },
            metadata: ts
          }, ms, sC), (0, ks.h)(null, null, ls, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ss => "alwaysForcePOT" in ss,
              get: ss => ss.alwaysForcePOT,
              set: (ss, Cs) => {
                ss.alwaysForcePOT = Cs
              }
            },
            metadata: ts
          }, CC, tC), (0, ks.h)(null, null, Vs, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ss => "_samples" in ss,
              get: ss => ss._samples,
              set: (ss, Cs) => {
                ss._samples = Cs
              }
            },
            metadata: ts
          }, kC, oC), (0, ks.h)(null, null, Gs, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ss => "adaptScaleToCurrentViewport" in ss,
              get: ss => ss.adaptScaleToCurrentViewport,
              set: (ss, Cs) => {
                ss.adaptScaleToCurrentViewport = Cs
              }
            },
            metadata: ts
          }, EC, PC), ts && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ts
          })
        })(), ss
      })(),
      Hs = !1;

    function Ts() {
      Hs || (Hs = !0, xs.d.prototype.setTextureFromPostProcess = function(ss, Cs, ts) {
        let ks = null;
        Cs && (Cs._forcedOutputTexture ? ks = Cs._forcedOutputTexture : Cs._textures.data[Cs._currentRenderTextureInd] && (ks = Cs._textures.data[Cs._currentRenderTextureInd])), this._bindTexture(ss, ks?.texture ?? null, ts)
      }, xs.d.prototype.setTextureFromPostProcessOutput = function(ss, Cs, ts) {
        this._bindTexture(ss, Cs?._outputTexture?.texture ?? null, ts)
      }, Os.d.prototype.setTextureFromPostProcess = function(ss, Cs) {
        this._engine.setTextureFromPostProcess(this._samplers[ss], Cs, ss)
      }, Os.d.prototype.setTextureFromPostProcessOutput = function(ss, Cs) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ss], Cs, ss)
      }, (0, ps.g)("BABYLON.PostProcess", fs))
    }
  },
  56705: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      e: () => Es
    });
    var ks = ts(56683),
      os = ts(40194);
    class Es extends ks.c {
      _gatherImports(ss, Cs) {
        ss ? (this._webGPUReady = !0, Cs.push(Promise.all([ts.e(723).then((() => ts(67345)))]))) : Cs.push(Promise.all([ts.e(724).then((() => ts(67353)))])), super._gatherImports(ss, Cs)
      }
      constructor(ss) {
        let Cs = arguments.length > 2 ? arguments[2] : void 0;
        const ts = {
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || os.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Es.FragmentUrl,
          ...Cs
        };
        ts.engine || (ts.engine = os.e.LastCreatedEngine), super(ts)
      }
    }
    Es.FragmentUrl = "pass";
    class Ps extends ks.c {
      _gatherImports(ss, Cs) {
        ss ? (this._webGPUReady = !0, Cs.push(Promise.all([ts.e(725).then((() => ts(67360)))]))) : Cs.push(Promise.all([ts.e(726).then((() => ts(67369)))])), super._gatherImports(ss, Cs)
      }
      constructor(ss) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || os.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Ps.FragmentUrl,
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
    Ps.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);