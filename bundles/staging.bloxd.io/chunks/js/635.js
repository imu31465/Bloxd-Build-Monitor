export const id = 635;
export const ids = [635];
export const modules = {
  54671: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ys
    });
    var Ts = fs(39081),
      ws = fs(39049),
      Ds = fs(42862),
      Ks = fs(42541),
      ls = fs(42326),
      Fs = fs(40759),
      vs = fs(42523),
      Us = fs(42552),
      Hs = fs(39060),
      as = fs(42290),
      Bs = fs(42498),
      Os = fs(42582);
    class As {
      get renderList() {
        return this._renderList
      }
      set renderList(ss) {
        this._renderList !== ss && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ss && (this._unObserveRenderList = (0, Hs.j)(ss, this._renderListHasChanged)), this._renderList = ss)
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
              const Qs = this._renderPassIds[ss];
              this._engine._renderPassNames[Qs] = `${this._name}#${ss}`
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
      setMaterialForRendering(ss, Qs) {
        let fs;
        fs = Array.isArray(ss) ? ss : [ss];
        for (let Ts = 0; Ts < fs.length; ++Ts)
          for (let ss = 0; ss < this.options.numPasses; ++ss) {
            let ws = fs[Ts];
            fs[Ts].wV && (ws = fs[Ts].zFs), ws.setMaterialForRenderPass(this._renderPassIds[ss], void 0 !== Qs ? Array.isArray(Qs) ? Qs[ss] : Qs : void 0)
          }
      }
      _freezeActiveMeshes(ss) {
        this._freezeActiveMeshesCancel = (0, as.g)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ss)
            for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ss, Qs) => {
          this._freezeActiveMeshesCancel = null, Qs ? (Fs.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ss && Fs.e.Error(ss)) : (Fs.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ss && (Fs.e.Error(ss), ss.stack && Fs.e.Error(ss.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ss, Qs, fs) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ss, Qs) => {
          const fs = this._renderList ? this._renderList.length : 0;
          if (0 === Qs && fs > 0 || 0 === fs)
            for (const Ts of this._scene.meshes) Ts._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new Ts.e, this.onAfterRenderObservable = new Ts.e, this.onBeforeRenderingManagerRenderObservable = new Ts.e, this.onAfterRenderingManagerRenderObservable = new Ts.e, this.onInitRenderingObservable = new Ts.e, this.onFinishRenderingObservable = new Ts.e, this.onFastPathRenderObservable = new Ts.e, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Bs.g(256), this._activeBoundingBoxes = new Bs.g(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ss, this._scene = Qs, this._engine = this._scene.tO(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...fs
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Us.b(Qs), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ss of this._scene.lights) ss.getTypeID() === Os.b.LIGHTTYPEID_CLUSTERED_CONTAINER && ss.isSupported && ss._updateBatches(this.activeCamera).render()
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
      _createSceneUBO(ss, Qs) {
        const fs = this._scene.tO(),
          Ts = new vs.c(fs, void 0, Qs, ss, void 0, !1);
        return Ts.addUniform("viewProjection", 16), Qs && Ts.addUniform("viewProjectionR", 16), Ts.addUniform("view", 16), Ts.addUniform("projection", 16), Ts.addUniform("vEyePosition", 4), Ts.addUniform("inverseProjection", 16), Ts
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ss = this._engine._currentRenderTarget,
          Qs = !(!ss || !ss.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ss = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ss} for ${this.name}`, Qs)), this._sceneUBOIsMultiview.push(Qs)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Qs && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Qs), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Qs);
        const fs = this._sceneUBOs[this._currentSceneUBOIndex++];
        return fs.unbindEffect(), fs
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
      isReadyForRendering(ss, Qs) {
        this.prepareRenderList(), this.initRender(ss, Qs);
        const fs = this._checkReadiness();
        return this.finishRender(), fs
      }
      prepareRenderList() {
        const ss = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Qs = 0; Qs < this._waitingRenderList.length; Qs++) {
              const fs = this._waitingRenderList[Qs],
                Ts = ss.getMeshById(fs);
              Ts && this.renderList.push(Ts)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ss = this._scene.meshes;
          for (let Qs = 0; Qs < ss.length; Qs++) {
            const fs = ss[Qs];
            this.renderListPredicate(fs) && this.renderList.push(fs)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ss, Qs) {
        const fs = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), fs && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(fs.getViewMatrix(), fs.getProjectionMatrix(!0)), this._scene._activeCamera = fs, this._engine.setViewport(fs.rigParent ? fs.rigParent.viewport : fs.viewport, ss, Qs)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ss = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ss.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ss._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ss.activeCamera && ss.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ss.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ss], this.onBeforeRenderObservable.notifyObservers(ss);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ss);
        else {
          const Qs = this._prepareRenderingManager(ss),
            fs = this._scene.getOutlineRenderer?.(),
            Ts = fs?.enabled;
          fs && (fs.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ss), this._renderingManager.render(this.customRenderFunction, Qs, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ss), fs && (fs.enabled = Ts)
        }
        Qs || this.onAfterRenderObservable.notifyObservers(ss), this._engine.currentRenderPassId = fs
      }
      _checkReadiness() {
        const ss = this._scene,
          Qs = this._engine.currentRenderPassId;
        let fs = !0;
        ss.getViewMatrix() || ss.updateTransformMatrix();
        const Ts = this.options.numPasses;
        for (let ws = 0; ws < Ts && fs; ws++) {
          const Qs = this.renderList ? this.renderList : ss.frameGraph ? ss.meshes : ss.getActiveMeshes().data,
            Ds = this.renderList || ss.frameGraph ? Qs.length : ss.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[ws], this.onBeforeRenderObservable.notifyObservers(ws);
          let Ks = null,
            ls = Ds;
          this.getCustomRenderList && (Ks = this.getCustomRenderList(ws, Qs, Ds), Ks && (ls = Ks.length)), Ks || (Ks = Qs), this.options.doNotChangeAspectRatio || ss.updateTransformMatrix(!0);
          for (let ss = 0; ss < ls && fs; ++ss) {
            const Qs = Ks[ss];
            if (!Qs.isEnabled() || Qs.isBlocked || !Qs.isVisible || !Qs.Zk) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Qs, this.refreshRate, !0)) {
                fs = !1;
                continue
              }
            } else if (!Qs.isReady(!0)) {
              fs = !1;
              continue
            }
            let Ts = Qs._edgesRenderer,
              ws = Qs.hasThinInstances;
            if (Qs.wV) {
              const ss = Qs.zFs;
              ss.edgesShareWithInstances && ss._edgesRenderer?.isEnabled && (Ts = ss._edgesRenderer, ws = !0)
            } else Qs.EFs && Qs.edgesShareWithInstances && (ws = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && Ts?.isEnabled && (Ts.isReady(ws) || (fs = !1))
          }
          if (this.renderParticles && ss.particlesEnabled) {
            const Qs = this.particleSystemList || ss.Lk;
            for (const ss of Qs) ss.isReady() || (fs = !1)
          }
          if (this.renderSprites && ss.spritesEnabled) {
            const Qs = this.spriteManagerList || ss.spriteManagers;
            if (Qs)
              for (const Ts of Qs) ss.activeCamera && 0 === (Ts.layerMask & ss.activeCamera.layerMask) || Ts.isReady && !Ts.isReady() && (fs = !1)
          }
          this.onAfterRenderObservable.notifyObservers(ws), Ts > 1 && (ss.incrementRenderId(), ss.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Qs, fs
      }
      _prepareRenderingManager() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = this._scene;
        let Ts, ws, Ds = null;
        const Ks = this.renderList ? this.renderList : fs.frameGraph ? fs.meshes : fs.getActiveMeshes().data,
          ls = this.renderList || fs.frameGraph ? Ks.length : fs.getActiveMeshes().length;
        if (this.getCustomRenderList && (Ds = this.getCustomRenderList(ss, Ks, ls)), Ds) Ts = Ds.length, ws = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Qs && !this._engine.isWebGPU) return Ks;
          this._defaultRenderListPrepared = !0, Ds = Ks, Ts = ls, ws = !this.renderList || this.forceLayerMaskCheck
        }
        const Fs = fs.activeCamera,
          vs = this.cameraForLOD ?? Fs,
          Us = fs.getBoundingBoxRenderer?.();
        if (fs._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Us) {
            Us.reset();
            for (let ss = 0; ss < this._activeBoundingBoxes.length; ss++) {
              const Qs = this._activeBoundingBoxes.data[ss];
              Us.renderList.push(Qs)
            }
          }
          return Ds
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Us && Us.reset(), this.renderMeshes) {
          const ss = fs.getRenderId(),
            Qs = fs.getFrameId();
          for (let Ks = 0; Ks < Ts; Ks++) {
            const Ts = Ds[Ks];
            if (Ts && !Ts.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(Ts, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!Ts.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Ds, Ks;
              if (vs) {
                const ss = Ts._internalAbstractMeshDataInfo._currentLOD.get(vs);
                ss && ss[1] === Qs ? Ds = ss[0] : (Ds = fs.customLODSelector ? fs.customLODSelector(Ts, vs) : Ts.getLOD(vs), ss ? (ss[0] = Ds, ss[1] = Qs) : Ts._internalAbstractMeshDataInfo._currentLOD.set(vs, [Ds, Qs]))
              } else Ds = Ts;
              if (!Ds) continue;
              if (Ds !== Ts && 0 !== Ds.billboardMode && Ds.computeWorldMatrix(), Ds._preActivateForIntermediateRendering(ss), Ks = !(!ws || !Fs) && 0 === (Ts.layerMask & Fs.layerMask), Ts.isEnabled() && Ts.isVisible && Ts.Zk && !Ks) {
                if (this._activeMeshes.push(Ts), Ds._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Ds !== Ts && Ds._activate(ss, !0), this.enableBoundingBoxRendering && Us && Us._preActiveMesh(Ts), Ts._activate(ss, !0) && Ts.Zk.length) {
                  Ts.wV ? Ts._internalAbstractMeshDataInfo._actAsRegularMesh && (Ds = Ts) : Ds._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Ds._internalAbstractMeshDataInfo._isActiveIntermediate = !0, fs._prepareSkeleton(Ds);
                  for (let ss = 0; ss < Ds.Zk.length; ss++) {
                    const Qs = Ds.Zk[ss];
                    this.enableBoundingBoxRendering && Us && Us._evaluateSubMesh(Ts, Qs), this._renderingManager.dispatch(Qs, Ds)
                  }
                }
                Ts._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Us && Qs)
          for (let Hs = 0; Hs < Us.renderList.length; Hs++) {
            const ss = Us.renderList.data[Hs];
            this._activeBoundingBoxes.push(ss)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ss = this.particleSystemList || fs.Lk;
          for (let Qs = 0; Qs < ss.length; Qs++) {
            const fs = ss[Qs],
              Ts = fs.emitter;
            fs.isStarted() && Ts && (!Ts.position || Ts.isEnabled()) && this._renderingManager.dispatchParticles(fs)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Ds
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ss, Qs, fs, Ts)
      }
      setRenderingAutoClearDepthStencil(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ss, Qs, fs, Ts), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ss = new As(this.name, this._scene, this.options);
        return this.renderList && (ss.renderList = this.renderList.slice(0)), ss
      }
      dispose() {
        const ss = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Qs = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let fs = 0; fs < Qs; fs++) {
          const Qs = ss[fs];
          Qs && void 0 !== Qs.getMaterialForRenderPass(this.renderPassId) && Qs.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const fs of this._sceneUBOs) fs.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === As.REFRESHRATE_RENDER_ONCE && (this.refreshRate = As.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    As.REFRESHRATE_RENDER_ONCE = 0, As.REFRESHRATE_RENDER_ONEVERYFRAME = 1, As.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Ms = fs(42282);
    class ys extends Ds.f {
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
      setMaterialForRendering(ss, Qs) {
        this._objectRenderer.setMaterialForRendering(ss, Qs)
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
        const Qs = this.Rm();
        Qs && Qs.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ss, Qs, fs) {
        let Ks, ls, vs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Us = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Hs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          as = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Bs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Ds.f.TRILINEAR_SAMPLINGMODE,
          Os = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Ms = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          ys = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          es = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          ns = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          Ns = arguments.length > 13 ? arguments[13] : void 0,
          cs = arguments.length > 14 ? arguments[14] : void 0,
          Gs = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Cs = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          ks = !0,
          hs = !1;
        if ("object" === typeof vs) {
          const ss = vs;
          vs = !!ss.generateMipMaps, Us = ss.doNotChangeAspectRatio ?? !0, Hs = ss.type ?? 0, as = !!ss.isCube, Bs = ss.samplingMode ?? Ds.f.TRILINEAR_SAMPLINGMODE, Os = ss.generateDepthBuffer ?? !0, Ms = !!ss.generateStencilBuffer, ys = !!ss.isMulti, es = ss.format ?? 5, ns = !!ss.delayAllocation, Ns = ss.samples, cs = ss.creationFlags, Gs = !!ss.noColorAttachment, Cs = !!ss.useSRGBBuffer, Ks = ss.colorAttachment, ks = ss.gammaSpace ?? ks, ls = ss.existingObjectRenderer, hs = !!ss.enableClusteredLights
        }
        if (super(null, fs, !vs, void 0, Bs, void 0, void 0, void 0, void 0, es), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new Ts.e, this.onAfterUnbindObservable = new Ts.e, this.onClearObservable = new Ts.e, this.onResizeObservable = new Ts.e, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = ws.m.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(fs = this.Rm())) return;
        const Zs = this.Rm().tO();
        this._gammaSpace = ks, this._coordinatesMode = Ds.f.PROJECTION_MODE, this.name = ss, this.isRenderTarget = !0, this._initialSizeParameter = Qs, this._dontDisposeObjectRenderer = !!ls, this._processSizeParameter(Qs), this._objectRenderer = ls ?? new As(ss, fs, {
          numPasses: as ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Us,
          enableClusteredLights: hs
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ss = this._scene;
          if (!this._disableEngineStages)
            for (const Qs of ss._beforeRenderTargetClearStage) Qs.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Zs) : this.skipInitialClear || Zs.clear(this.clearColor ?? ss.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ss.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Qs of ss._beforeRenderTargetDrawStage) Qs.action(this, this._currentFaceIndex, this._currentLayer);
          Zs._debugPushGroup && Zs._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Zs._debugPopGroup && Zs._debugPopGroup(), !this._disableEngineStages)
            for (const Qs of this._scene._afterRenderTargetDrawStage) Qs.action(this, this._currentFaceIndex, this._currentLayer);
          const ss = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Qs of this._scene._afterRenderTargetPostProcessStage) Qs.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ss), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Zs) : Fs.e.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Zs) : this.skipInitialClear || Zs.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Zs.onResizeObservable.add((() => {})), this._generateMipMaps = !!vs, this._doNotChangeAspectRatio = Us, ys || (this._renderTargetOptions = {
          generateMipMaps: vs,
          type: Hs,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Os,
          generateStencilBuffer: Ms,
          samples: Ns,
          creationFlags: cs,
          noColorAttachment: Gs,
          useSRGBBuffer: Cs,
          colorAttachment: Ks,
          label: this.name
        }, this.samplingMode === Ds.f.NEAREST_SAMPLINGMODE && (this.wrapU = Ds.f.CLAMP_ADDRESSMODE, this.wrapV = Ds.f.CLAMP_ADDRESSMODE), ns || (as ? (this._renderTarget = fs.tO().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Ds.f.INVCUBIC_MODE, this._textureMatrix = ws.c.Identity()) : this._renderTarget = fs.tO().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== Ns && (this.samples = Ns)))
      }
      createDepthStencilTexture() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Ds = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ss, Qs, fs, Ts, ws, Ds)
      }
      _processSizeParameter(ss) {
        if (ss.ratio) {
          this._sizeRatio = ss.ratio;
          const Qs = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Qs.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Qs.getRenderHeight(), this._sizeRatio)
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
          const ss = this.Rm();
          if (!ss) return;
          this._postProcessManager = new Ks.d(ss), this._postProcesses = new Array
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
        const Qs = this._postProcesses.indexOf(ss); - 1 !== Qs && (this._postProcesses.splice(Qs, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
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
        const Qs = this._size.depth;
        return Qs || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ss) {
        const Qs = Math.max(1, this.getRenderSize() * ss);
        this.resize(Qs)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ss) {
        const Qs = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const fs = this.Rm();
        fs && (this._processSizeParameter(ss), this._renderTarget = Qs ? fs.tO().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : fs.tO().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ss, Qs)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => fs(54687))).then((ss => this._dumpTools = ss))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ss = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ss
      }
      _render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = this.Rm();
        if (!fs) return;
        void 0 !== this.useCameraPostProcesses && (ss = this.useCameraPostProcesses);
        const Ts = fs.tO();
        if (Ts._debugPushGroup && Ts._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let ws = 0; ws < 6; ws++) this._renderToTarget(ws, ss, Qs), fs.incrementRenderId(), fs.resetCachedMaterial();
          else this._renderToTarget(0, ss, Qs);
        else
          for (let ws = 0; ws < this.getRenderLayers(); ws++) this._renderToTarget(0, ss, Qs, ws), fs.incrementRenderId(), fs.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), Ts._debugPopGroup && Ts._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ss, Qs) {
        const fs = ss * Qs,
          Ts = (0, ls.l)(fs + 16384 / (128 + fs));
        return Math.min((0, ls.b)(ss), Ts)
      }
      _bindFrameBuffer() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const fs = this.Rm();
        if (!fs) return;
        const Ts = fs.tO();
        this._renderTarget && Ts.bindFramebuffer(this._renderTarget, this.isCube ? ss : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Qs)
      }
      _unbindFrameBuffer(ss, Qs) {
        this._renderTarget && ss.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Qs)
        }))
      }
      _prepareFrame(ss, Qs, fs, Ts) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Qs, fs) : Ts && ss.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Qs, fs)
      }
      _renderToTarget(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ws = this.Rm();
        if (!ws) return;
        const Ds = ws.tO();
        this._currentFaceIndex = ss, this._currentLayer = Ts, this._currentUseCameraPostProcess = Qs, this._currentDumpForDebug = fs, this._prepareFrame(ws, ss, Ts, Qs), this._objectRenderer.render(ss + Ts, !0), this._unbindFrameBuffer(Ds, ss), this._texture && this.isCube && 5 === ss && Ds.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ss, Qs, fs, Ts)
      }
      setRenderingAutoClearDepthStencil(ss, Qs) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ss, Qs)
      }
      clone() {
        const ss = this.getSize(),
          Qs = new ys(this.name, ss, this.Rm(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Qs.hasAlpha = this.hasAlpha, Qs.level = this.level, Qs.coordinatesMode = this.coordinatesMode, this.renderList && (Qs.renderList = this.renderList.slice(0)), Qs
      }
      serialize() {
        if (!this.name) return null;
        const ss = super.serialize();
        if (ss.renderTargetSize = this.getRenderSize(), ss.renderList = [], this.renderList)
          for (let Qs = 0; Qs < this.renderList.length; Qs++) ss.renderList.push(this.renderList[Qs].id);
        return ss
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.Rm().tO().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ss = this.Rm();
        if (!ss) return;
        let Qs = ss.customRenderTargets.indexOf(this);
        Qs >= 0 && ss.customRenderTargets.splice(Qs, 1);
        for (const fs of ss.cameras) Qs = fs.customRenderTargets.indexOf(this), Qs >= 0 && fs.customRenderTargets.splice(Qs, 1);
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
    ys.REFRESHRATE_RENDER_ONCE = As.REFRESHRATE_RENDER_ONCE, ys.REFRESHRATE_RENDER_ONEVERYFRAME = As.REFRESHRATE_RENDER_ONEVERYFRAME, ys.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = As.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(ys.prototype, "noPrePassRenderer") || Object.defineProperty(ys.prototype, "noPrePassRenderer", (0, Ms.f)("RenderTargetTexture", "noPrePassRenderer"))
  },
  54657: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs,
      g: () => Us
    });
    var Ts = fs(42534),
      ws = fs(40111),
      Ds = fs(39081),
      Ks = fs(42252),
      ls = fs(42714);
    const Fs = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class vs {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fs;
        this._fullscreenViewport = new ws.d(0, 0, 1, 1);
        const fs = Qs.positions ?? Fs.positions,
          Ds = Qs.indices ?? Fs.indices;
        this.engine = ss, this._vertexBuffers = {
          [Ts.n.PositionKind]: new Ts.n(ss, fs, Ts.n.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ss.createIndexBuffer(Ds), this._indexBufferLength = Ds.length, this._onContextRestoredObserver = ss.dO.add((() => {
          this._indexBuffer = ss.createIndexBuffer(Ds);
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
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Qs, this.engine.stencilState.stencilTest = fs, this.engine.enableEffect(ss.drawWrapper), this.bindBuffers(ss.effect), ss.onApplyObservable.notifyObservers({})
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
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ss.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const fs = null === Qs ? null : this._isRenderTargetTexture(Qs) ? Qs.renderTarget : Qs;
        fs && this.engine.bindFramebuffer(fs), this.applyEffectWrapper(ss), this.draw(), fs && this.engine.unBindFramebuffer(fs), this.restoreStates()
      }
      dispose() {
        const ss = this._vertexBuffers[Ts.n.PositionKind];
        ss && (ss.dispose(), delete this._vertexBuffers[Ts.n.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.dO.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Us {
      static RegisterShaderCodeProcessing(ss, Qs) {
        Qs ? Us._CustomShaderCodeProcessing[ss ?? ""] = Qs : delete Us._CustomShaderCodeProcessing[ss ?? ""]
      }
      static _GetShaderCodeProcessing(ss) {
        return Us._CustomShaderCodeProcessing[ss] ?? Us._CustomShaderCodeProcessing[""]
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
        this.alphaMode = 0, this.onEffectCreatedObservable = new Ds.e(void 0, !0), this.onApplyObservable = new Ds.e, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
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
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.dO.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new ls.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Qs = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Qs, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ts = arguments.length > 2 ? arguments[2] : void 0,
          ws = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, ws && this._importPromises.push(...ws);
        const Ds = this.options.engine.isWebGPU && !Us.ForceGLSL;
        this._gatherImports(Ds, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Ds && this._webGPUReady ? fs.e(687).then((() => fs(65288))) : fs.e(677).then((() => fs(65146)))), void 0 !== Ts && Ts(Ds, this._importPromises), Ds && this._webGPUReady && (this.options.shaderLanguage = 1), ss || this.updateEffect(Qs)
      }
      updateEffect() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ts = arguments.length > 3 ? arguments[3] : void 0,
          ws = arguments.length > 4 ? arguments[4] : void 0,
          Ds = arguments.length > 5 ? arguments[5] : void 0,
          ls = arguments.length > 6 ? arguments[6] : void 0,
          Fs = arguments.length > 7 ? arguments[7] : void 0;
        const vs = Us._GetShaderCodeProcessing(this.name);
        if (vs?.defineCustomBindings) {
          const Ts = Qs?.slice() ?? [];
          Ts.push(...this.options.uniforms);
          const ws = fs?.slice() ?? [];
          ws.push(...this.options.samplers), ss = vs.defineCustomBindings(this.name, ss, Ts, ws), Qs = Ts, fs = ws
        }
        this.options.defines = ss || "";
        const Hs = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let as;
        as = this.options.extraInitializationsAsync ? async () => {
          await (Hs?.()), await this.options.extraInitializationsAsync()
        }: Hs, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: ls ?? this._shaderPath.vertex,
          fragment: Fs ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Qs || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: fs || this.options.samplers,
          defines: null !== ss ? ss : "",
          fallbacks: null,
          onCompiled: ws ?? this.options.onCompiled,
          onError: Ds ?? null,
          indexParameters: Ts || this.options.indexParameters,
          processCodeAfterIncludes: vs?.processCodeAfterIncludes ? (ss, Qs) => vs.processCodeAfterIncludes(this.name, ss, Qs) : null,
          processFinalCode: vs?.processFinalCode ? (ss, Qs) => vs.processFinalCode(this.name, ss, Qs) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: as
        }, this.options.engine) : this._drawWrapper.effect = new Ks.c(this._shaderPath, this.options.attributeNames, Qs || this.options.uniforms, fs || this.options.samplerNames, this.options.engine, ss, void 0, ws || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, as), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ss && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Us._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.tO().dO.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Us.ForceGLSL = !1, Us._CustomShaderCodeProcessing = {}
  },
  54687: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      Dispose: () => es,
      DumpData: () => ys,
      DumpDataAsync: () => Ms,
      DumpFramebuffer: () => As,
      DumpTools: () => ns,
      EncodeImageAsync: () => Os,
      RegisterDumpTools: () => cs
    });
    var Ts = fs(42400),
      ws = fs(54657),
      Ds = fs(42490),
      Ks = fs(39085),
      ls = fs(39074),
      Fs = fs(40759),
      vs = fs(42460),
      Us = fs(42406);
    let Hs = null;
    async function as() {
      return Hs || (Hs = async function() {
        const ss = ls.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ss instanceof OffscreenCanvas && Fs.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Qs
        } = await Promise.resolve().then((() => fs(42244)));
        if (!Qs.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const Ts = new Qs(ss, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        ls.c.Instances.pop(), ls.c.OnEnginesDisposedObservable.add((ss => {
          Ts && ss !== Ts && !Ts.bZ && 0 === ls.c.Instances.length && es()
        })), Ts.getCaps().parallelShaderCompile = void 0;
        const Ds = new ws.d(Ts),
          {
            passPixelShader: Ks
          } = await fs.e(695).then((() => fs(65348))),
          vs = new ws.g({
            engine: Ts,
            name: Ks.name,
            fragmentShader: Ks.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ss,
          dumpEngine: {
            engine: Ts,
            renderer: Ds,
            wrapper: vs
          }
        }
      }()), await Hs
    }
    let Bs = (() => {
      var ss;
      let Qs, fs = [];
      return ss = class {
        static async EncodeImageAsync(ss, Qs, fs, Ts, ws, Ks) {
          const ls = await as(),
            Fs = ls.dumpEngine;
          Fs.engine.setSize(Qs, fs, !0);
          const vs = Fs.engine.createRawTexture(ss, Qs, fs, 5, !1, !ws, 1);
          return Fs.renderer.setViewport(), Fs.renderer.applyEffectWrapper(Fs.wrapper), Fs.wrapper.effect._bindTexture("textureSampler", vs), Fs.renderer.draw(), vs.dispose(), await new Promise(((ss, Qs) => {
            Ds.k.ToBlob(ls.canvas, (fs => {
              fs ? ss(fs) : Qs(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), Ts, Ks)
          }))
        }
      }, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [Us.i], (0, Ts.i)(ss, null, Qs, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ss => "EncodeImageAsync" in ss,
            get: ss => ss.EncodeImageAsync
          },
          metadata: ws
        }, null, fs), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        }), (0, Ts.l)(ss, fs)
      })(), ss
    })();
    const Os = Bs.EncodeImageAsync;
    async function As(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ds = arguments.length > 5 ? arguments[5] : void 0,
        Ks = arguments.length > 6 ? arguments[6] : void 0;
      const ls = await fs.readPixels(0, 0, ss, Qs);
      ys(ss, Qs, new Uint8Array(ls.buffer), Ts, ws, Ds, !0, void 0, Ks)
    }
    async function Ms(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ws = arguments.length > 4 ? arguments[4] : void 0,
        ls = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Us = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Hs = arguments.length > 7 ? arguments[7] : void 0;
      if (fs instanceof Float32Array) {
        const ss = new Uint8Array(fs.length);
        let Qs = fs.length;
        for (; Qs--;) {
          const Ts = fs[Qs];
          ss[Qs] = Math.round(255 * (0, Ks.Clamp)(Ts))
        }
        fs = ss
      }
      const as = await Bs.EncodeImageAsync(fs, ss, Qs, Ts, ls, Hs);
      void 0 !== ws && Ds.k.DownloadBlob(as, ws), as.type !== Ts && Fs.e.Warn(`DumpData: The requested mimeType '${Ts}' is not supported. The result has mimeType '${as.type}' instead.`);
      const Os = await as.arrayBuffer();
      return Us ? Os : `data:${Ts};base64,${(0,vs.g)(Os)}`
    }

    function ys(ss, Qs, fs, Ts) {
      let ws = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== ws || Ts || (ws = ""), Ms(ss, Qs, fs, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", ws, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ss => {
        Ts && Ts(ss)
      }))
    }

    function es() {
      Hs && (Hs?.then((ss => {
        ss.canvas instanceof HTMLCanvasElement && ss.canvas.remove(), ss.dumpEngine && (ss.dumpEngine.engine.dispose(), ss.dumpEngine.renderer.dispose(), ss.dumpEngine.wrapper.dispose())
      })), Hs = null)
    }
    const ns = {
      DumpData: ys,
      DumpDataAsync: Ms,
      DumpFramebuffer: As,
      Dispose: es
    };
    let Ns = !1;

    function cs() {
      if (Ns) return;
      Ns = !0;
      Ds.k.DumpData = ys, Ds.k.DumpDataAsync = Ms, Ds.k.DumpFramebuffer = As
    }
  },
  54669: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Bs,
      c: () => Os,
      g: () => As
    });
    var Ts = fs(42862),
      ws = fs(54671),
      Ds = fs(42400),
      Ks = fs(54651),
      ls = fs(42422),
      Fs = fs(54679),
      vs = fs(42406);
    class Us extends Ks.b {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(ss, Qs) {
        let fs = arguments.length > 4 ? arguments[4] : void 0;
        const Ts = {
          size: "number" === typeof Qs ? Qs : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: fs,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...Qs
        };
        super(ss, Fs.f.FragmentUrl, {
          effectWrapper: "number" !== typeof Qs && Qs.effectWrapper ? void 0 : new Fs.f(ss, fs, Ts),
          ...Ts
        })
      }
      static _Parse(ss, Qs, fs, Ts) {
        return ls.e.Parse((() => new Us(ss.name, ss.options, Qs, ss.renderTargetSamplingMode, ss._engine, ss.reusable)), ss, fs, Ts)
      }
    }(() => {
      var ss;
      let Qs, fs = Ks.b,
        Ts = [];
      ss = class extends fs {
        get face() {
          return this._effectWrapper.face
        }
        set face(ss) {
          this._effectWrapper.face = ss
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ss, Qs) {
          let fs = arguments.length > 4 ? arguments[4] : void 0;
          const ws = {
            size: "number" === typeof Qs ? Qs : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: fs,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Qs
          };
          super(ss, Fs.f.FragmentUrl, {
            effectWrapper: "number" !== typeof Qs && Qs.effectWrapper ? void 0 : new Fs.e(ss, fs, ws),
            ...ws
          }), (0, Ds.l)(this, Ts)
        }
        static _Parse(Qs, fs, Ts, ws) {
          return ls.e.Parse((() => new ss(Qs.name, Qs.options, fs, Qs.renderTargetSamplingMode, Qs._engine, Qs.reusable)), Qs, Ts, ws)
        }
      }, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(fs[Symbol.metadata] ?? null) : void 0;
        Qs = [(0, vs.J)()], (0, Ds.i)(ss, null, Qs, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ss => "face" in ss,
            get: ss => ss.face
          },
          metadata: ws
        }, null, Ts), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })()
    })();
    var Hs = fs(39085),
      as = fs(42472);

    function Bs(ss, Qs, fs, Ts, ws, Ds, ls, Fs) {
      const vs = Qs.tO();
      return Qs.isReady = !1, ws = ws ?? Qs.samplingMode, Ts = Ts ?? Qs.type, Ds = Ds ?? Qs.format, ls = ls ?? Qs.width, Fs = Fs ?? Qs.height, -1 === Ts && (Ts = 0), new Promise((Us => {
        const Hs = new Ks.b("postprocess", ss, null, null, 1, null, ws, vs, !1, void 0, Ts, void 0, null, !1, Ds);
        Hs.externalTextureSamplerBinding = !0;
        const as = vs.createRenderTargetTexture({
          width: ls,
          height: Fs
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: ws,
          type: Ts,
          format: Ds
        });
        Hs.onEffectCreatedObservable.addOnce((ss => {
          ss.executeWhenCompiled((() => {
            Hs.onApply = ss => {
              ss._bindTexture("textureSampler", Qs), ss.setFloat2("scale", 1, 1)
            }, fs.postProcessManager.directRender([Hs], as, !0), vs.restoreDefaultFramebuffer(), vs._releaseTexture(Qs), Hs && Hs.dispose(), as._swapAndDie(Qs), Qs.type = Ts, Qs.format = 5, Qs.isReady = !0, Us(Qs)
          }))
        }))
      }))
    }
    async function Os(ss, Qs, Ds) {
      let ls = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Fs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        vs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Us = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(ss) {
        if (ss.isReady()) return;
        if (ss.loadingError) throw new Error(ss.errorObject?.message || `Texture ${ss.name} errored while loading.`);
        const Qs = ss.onLoadObservable;
        if (Qs) return await new Promise((ss => Qs.addOnce((() => ss()))));
        const fs = ss._texture?.onLoadedObservable;
        if (fs) return await new Promise((ss => fs.addOnce((() => ss()))));
        throw new Error(`Cannot determine readiness of texture ${ss.name}.`)
      }(ss);
      const as = ss.getInternalTexture(),
        Bs = ss.is3D || !!as?.is3D,
        {
          width: Os,
          height: As
        } = ss.getSize(),
        Ms = Qs ?? Os,
        ys = Ds ?? As;
      if (vs || Bs || function(ss) {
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
        }(ss.textureFormat) || Ms !== Os || ys !== As) {
        if (ss.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${vs?"RTT":"compression"} is not supported.`);
        return await async function(ss, Qs, Ds, ls, Fs) {
          let vs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Us = ss.Rm(),
            Hs = Us.tO(),
            as = ss.getInternalTexture(),
            Bs = ss.is3D || !!as?.is3D;
          let Os;
          if (Hs.isWebGPU ? Bs ? await fs.e(691).then((() => fs(65327))) : ss.isCube ? await fs.e(692).then((() => fs(65334))) : await fs.e(693).then((() => fs(65337))) : Bs ? await fs.e(688).then((() => fs(65303))) : ss.isCube ? await fs.e(689).then((() => fs(65312))) : await fs.e(690).then((() => fs(65318))), Bs) Os = new Ks.b("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: Ts.f.NEAREST_NEAREST_MIPNEAREST,
            engine: Hs,
            shaderLanguage: Hs.isWebGPU ? 1 : 0
          });
          else if (ss.isCube) {
            const ss = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            Os = new Ks.b("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: Ts.f.NEAREST_NEAREST_MIPNEAREST,
              engine: Hs,
              defines: ss[ls],
              shaderLanguage: Hs.isWebGPU ? 1 : 0
            })
          } else Os = new Ks.b("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: Ts.f.NEAREST_NEAREST_MIPNEAREST,
            engine: Hs,
            shaderLanguage: Hs.isWebGPU ? 1 : 0
          });
          await new Promise((ss => {
            Os.onEffectCreatedObservable.addOnce((Qs => {
              Qs.executeWhenCompiled((() => {
                ss(0)
              }))
            }))
          }));
          const As = new ws.c("temp", {
            width: Qs,
            height: Ds
          }, Us, !1);
          Os.onApply = function(Qs) {
            Qs.setTexture("textureSampler", ss), Qs.setFloat("lod", Fs), Qs.setInt("gamma", ss.gammaSpace ? 1 : 0), Bs && Qs.setFloat("slice", vs)
          };
          try {
            if (As.renderTarget && as) {
              const fs = as.samplingMode;
              0 !== Fs ? ss.updateSamplingMode(Ts.f.NEAREST_NEAREST_MIPNEAREST) : ss.updateSamplingMode(Ts.f.NEAREST_NEAREST), Us.postProcessManager.directRender([Os], As.renderTarget, !0), ss.updateSamplingMode(fs);
              const ws = await Hs.readPixels(0, 0, Qs, Ds),
                Ks = new Uint8Array(ws.buffer, ws.byteOffset, ws.byteLength);
              return Hs.unBindFramebuffer(As.renderTarget), Ks
            }
            throw Error("Render to texture failed.")
          } finally {
            As.dispose(), Os.dispose()
          }
        }(ss, Ms, ys, ls, Fs, Us)
      }
      let es = await ss.readPixels(ls, Fs);
      if (!es) throw new Error(`Failed to read pixels from texture ${ss.name}.`);
      if (es instanceof Float32Array) {
        const ss = new Uint8Array(es.length);
        let Qs = es.length;
        for (; Qs--;) {
          const fs = es[Qs];
          ss[Qs] = Math.round(255 * (0, Hs.Clamp)(fs))
        }
        es = ss
      }
      const ns = Ms * ys,
        Ns = 4 * ns;
      if (es.length !== Ns) {
        const ss = 0 === ns ? 0 : es.length / ns;
        if (1 === ss || 2 === ss || 3 === ss) {
          const Qs = new Uint8Array(Ns);
          for (let fs = 0, Ts = 0, ws = 0; fs < ns; fs++, ws += 4) {
            const fs = es[Ts++];
            if (1 === ss) {
              Qs[ws] = fs, Qs[ws + 1] = fs, Qs[ws + 2] = fs, Qs[ws + 3] = 255;
              continue
            }
            const Ds = es[Ts++];
            2 !== ss ? (Qs[ws] = fs, Qs[ws + 1] = Ds, Qs[ws + 2] = es[Ts++], Qs[ws + 3] = 255) : (Qs[ws] = fs, Qs[ws + 1] = Ds, Qs[ws + 2] = 0, Qs[ws + 3] = 255)
          }
          return Qs
        }
      }
      return es
    }
    const As = {
      CreateResizedCopy: function(ss, Qs, fs) {
        let Ds = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Ks = ss.Rm(),
          ls = Ks.tO(),
          Fs = new ws.c("resized" + ss.name, {
            width: Qs,
            height: fs
          }, Ks, !ss.noMipmap, !0, ss._texture.type, !1, ss.samplingMode, !1);
        Fs.wrapU = ss.wrapU, Fs.wrapV = ss.wrapV, Fs.uOffset = ss.uOffset, Fs.vOffset = ss.vOffset, Fs.uScale = ss.uScale, Fs.vScale = ss.vScale, Fs.uAng = ss.uAng, Fs.vAng = ss.vAng, Fs.wAng = ss.wAng, Fs.coordinatesIndex = ss.coordinatesIndex, Fs.level = ss.level, Fs.anisotropicFilteringLevel = ss.anisotropicFilteringLevel, Fs._texture.isReady = !1, ss.wrapU = Ts.f.CLAMP_ADDRESSMODE, ss.wrapV = Ts.f.CLAMP_ADDRESSMODE;
        const vs = new Us("pass", 1, null, Ds ? Ts.f.BILINEAR_SAMPLINGMODE : Ts.f.NEAREST_SAMPLINGMODE, ls, !1, 0);
        return vs.externalTextureSamplerBinding = !0, vs.onEffectCreatedObservable.addOnce((Qs => {
          Qs.executeWhenCompiled((() => {
            vs.onApply = function(Qs) {
              Qs.setTexture("textureSampler", ss)
            };
            const Qs = Fs.renderTarget;
            Qs && (Ks.postProcessManager.directRender([vs], Qs), ls.unBindFramebuffer(Qs), Fs.disposeFramebufferObjects(), vs.dispose(), Fs.getInternalTexture().isReady = !0)
          }))
        })), Fs
      },
      ApplyPostProcess: Bs,
      ToHalfFloat: as.e,
      FromHalfFloat: as.c,
      GetTextureDataAsync: Os
    }
  },
  54651: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Os
    });
    var Ts = fs(42400),
      ws = fs(42498),
      Ds = fs(39081),
      Ks = fs(39049),
      ls = fs(42252),
      Fs = fs(42406),
      vs = fs(42422),
      Us = fs(39095),
      Hs = fs(42294),
      as = fs(42326),
      Bs = fs(54657);
    let Os = (() => {
        var ss;
        let Qs, ls, Hs, Os, As, ys, es, ns, Ns, cs, Gs, Cs, ks, hs, Zs, Ls, ds = [],
          ts = [],
          rs = [],
          us = [],
          Is = [],
          ps = [],
          xs = [],
          qs = [],
          ms = [],
          is = [],
          Vs = [],
          Es = [],
          zs = [],
          Ys = [],
          gs = [],
          bs = [],
          Ws = [],
          Xs = [],
          Rs = [],
          Ps = [],
          os = [],
          Ss = [],
          sQ = [],
          QQ = [],
          fQ = [],
          TQ = [],
          wQ = [],
          DQ = [],
          KQ = [];
        return ss = class {
          static get ForceGLSL() {
            return Bs.g.ForceGLSL
          }
          static set ForceGLSL(ss) {
            Bs.g.ForceGLSL = ss
          }
          static RegisterShaderCodeProcessing(ss, Qs) {
            Bs.g.RegisterShaderCodeProcessing(ss, Qs)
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
            return this.Tss
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.WQs(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Qs, fs, ls, Fs, vs, Us) {
            let Hs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              as = arguments.length > 7 ? arguments[7] : void 0,
              Os = arguments.length > 8 ? arguments[8] : void 0,
              As = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              ys = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              es = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              ns = arguments.length > 12 ? arguments[12] : void 0,
              Ns = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              cs = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Gs = arguments.length > 15 ? arguments[15] : void 0,
              Cs = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Ts.l)(this, ds), null), this.uniqueId = (0, Ts.l)(this, ts, void 0), this.width = ((0, Ts.l)(this, rs), (0, Ts.l)(this, us, -1)), this.height = ((0, Ts.l)(this, Is), (0, Ts.l)(this, ps, -1)), this.nodeMaterialSource = ((0, Ts.l)(this, xs), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Ts.l)(this, qs, void 0), this.clearColor = ((0, Ts.l)(this, ms), (0, Ts.l)(this, is, void 0)), this.autoClear = ((0, Ts.l)(this, Vs), (0, Ts.l)(this, Es, !0)), this.forceAutoClearInAlphaMode = ((0, Ts.l)(this, zs), (0, Ts.l)(this, Ys, !1)), this.alphaConstants = ((0, Ts.l)(this, gs), (0, Ts.l)(this, bs, void 0)), this.animations = ((0, Ts.l)(this, Ws), []), this.enablePixelPerfectMode = (0, Ts.l)(this, Xs, !1), this.forceFullscreenViewport = ((0, Ts.l)(this, Rs), (0, Ts.l)(this, Ps, !0)), this.inspectableCustomProperties = (0, Ts.l)(this, os), this.scaleMode = (0, Ts.l)(this, Ss, 1), this.alwaysForcePOT = ((0, Ts.l)(this, sQ), (0, Ts.l)(this, QQ, !1)), this._samples = ((0, Ts.l)(this, fQ), (0, Ts.l)(this, TQ, 1)), this.adaptScaleToCurrentViewport = ((0, Ts.l)(this, wQ), (0, Ts.l)(this, DQ, !1)), this.doNotSerialize = ((0, Ts.l)(this, KQ), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new ws.g(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Ks.k(1, 1), this._texelSize = Ks.k.Zero(), this.onActivateObservable = new Ds.e, this.onSizeChangedObservable = new Ds.e, this.onApplyObservable = new Ds.e, this.onBeforeRenderObservable = new Ds.e, this.onAfterRenderObservable = new Ds.e, this.sV = new Ds.e, Ms();
            let ks, hs = 1,
              Zs = null;
            if (ls && !Array.isArray(ls)) {
              const ss = ls;
              ls = ss.uniforms ?? null, Fs = ss.samplers ?? null, hs = ss.size ?? 1, Us = ss.camera ?? null, Hs = ss.samplingMode ?? 1, as = ss.engine, Os = ss.reusable, As = Array.isArray(ss.defines) ? ss.defines.join("\n") : ss.defines ?? null, ys = ss.textureType ?? 0, es = ss.vertexUrl ?? "postprocess", ns = ss.indexParameters, Ns = ss.blockCompilation ?? !1, cs = ss.textureFormat ?? 5, Gs = ss.shaderLanguage ?? 0, Zs = ss.uniformBuffers ?? null, Cs = ss.extraInitializations, ks = ss.effectWrapper
            } else vs && (hs = "number" === typeof vs ? vs : {
              width: vs.width,
              height: vs.height
            });
            if (this._useExistingThinPostProcess = !!ks, this._effectWrapper = ks ?? new Bs.g({
                name: Qs,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: fs,
                engine: as || Us?.Rm().tO(),
                uniforms: ls,
                samplers: Fs,
                uniformBuffers: Zs,
                defines: As,
                vertexUrl: es,
                indexParameters: ns,
                blockCompilation: !0,
                shaderLanguage: Gs,
                extraInitializations: void 0
              }), this.name = Qs, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Us ? (this.Tss = Us, this._scene = Us.Rm(), Us.attachPostProcess(this), this._engine = this._scene.tO(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : as && (this._engine = as, this._engine.postProcesses.push(this)), this._options = hs, this.renderTargetSamplingMode = Hs || 1, this._reusable = Os || !1, this._textureType = ys, this._textureFormat = cs, this._shaderLanguage = Gs || 0, this._samplers = Fs || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = fs, this._vertexUrl = es, this._parameters = ls || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Zs || [], this._indexParameters = ns, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Qs = [];
              this._gatherImports(this._engine.isWebGPU && !ss.ForceGLSL, Qs), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(Ns, As, Cs, Qs)
            }
          }
          _gatherImports() {
            let ss = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ss.push(Promise.all([fs.e(687).then((() => fs(65288)))])) : ss.push(Promise.all([fs.e(677).then((() => fs(65146)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          tO() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(ss) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ss, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new ws.g(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Ts = arguments.length > 3 ? arguments[3] : void 0,
              ws = arguments.length > 4 ? arguments[4] : void 0,
              Ds = arguments.length > 5 ? arguments[5] : void 0,
              Ks = arguments.length > 6 ? arguments[6] : void 0,
              ls = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ss, Qs, fs, Ts, ws, Ds, Ks, ls), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ss, Qs) {
            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let ws = 0; ws < this._textureCache.length; ws++)
              if (this._textureCache[ws].texture.width === ss.width && this._textureCache[ws].texture.height === ss.height && this._textureCache[ws].postProcessChannel === fs && this._textureCache[ws].texture._generateDepthBuffer === Qs.generateDepthBuffer && this._textureCache[ws].texture.samples === Qs.samples) return this._textureCache[ws].texture;
            const Ts = this._engine.createRenderTargetTexture(ss, Qs);
            return this._textureCache.push({
              texture: Ts,
              postProcessChannel: fs,
              lastUsedRenderId: -1
            }), Ts
          }
          _flushTextureCache() {
            const ss = this._renderId;
            for (let Qs = this._textureCache.length - 1; Qs >= 0; Qs--)
              if (ss - this._textureCache[Qs].lastUsedRenderId > 100) {
                let ss = !1;
                for (let fs = 0; fs < this._textures.length; fs++)
                  if (this._textures.data[fs] === this._textureCache[Qs].texture) {
                    ss = !0;
                    break
                  } ss || (this._textureCache[Qs].texture.dispose(), this._textureCache.splice(Qs, 1))
              }
          }
          resize(ss, Qs) {
            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ss, this.height = Qs;
            let Ds = null;
            if (fs)
              for (let Fs = 0; Fs < fs._postProcesses.length; Fs++)
                if (null !== fs._postProcesses[Fs]) {
                  Ds = fs._postProcesses[Fs];
                  break
                } const Ks = {
                width: this.width,
                height: this.height
              },
              ls = {
                generateMipMaps: Ts,
                generateDepthBuffer: ws || Ds === this,
                generateStencilBuffer: (ws || Ds === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Ks, ls, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Ks, ls, 1)), this._texelSize.WQs(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ss;
            if (this._shareOutputWithPostProcess) ss = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ss = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Qs;
              ss = this.inputTexture;
              for (let fs = 0; fs < this._textureCache.length; fs++)
                if (this._textureCache[fs].texture === ss) {
                  Qs = this._textureCache[fs];
                  break
                } Qs && (Qs.lastUsedRenderId = this._renderId)
            }
            return ss
          }
          activate(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              fs = arguments.length > 2 ? arguments[2] : void 0;
            const Ts = null === ss || void 0 !== ss.cameraRigMode ? ss || this.Tss : null,
              ws = Ts?.Rm() ?? ss,
              Ds = ws.tO(),
              Ks = Ds.getCaps().maxTextureSize,
              ls = (Qs ? Qs.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Fs = (Qs ? Qs.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let vs = this._options.width || ls,
              Us = this._options.height || Fs;
            const Hs = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Bs = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ss = Ds.currentViewport;
                ss && (vs *= ss.width, Us *= ss.height)
              }(Hs || this.alwaysForcePOT) && (this._options.width || (vs = Ds.needPOTTextures ? (0, as.e)(vs, Ks, this.scaleMode) : vs), this._options.height || (Us = Ds.needPOTTextures ? (0, as.e)(Us, Ks, this.scaleMode) : Us)), this.width === vs && this.height === Us && (Bs = this._getTarget()) || this.resize(vs, Us, Ts, Hs, fs), this._textures.forEach((ss => {
                ss.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ss, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Bs || (Bs = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.WQs(ls / vs, Fs / Us), this._engine.bindFramebuffer(Bs, 0, ls, Fs, this.forceFullscreenViewport)) : (this._scaleRatio.WQs(1, 1), this._engine.bindFramebuffer(Bs, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Ts), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : ws.clearColor, ws._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Bs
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
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.tO().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ss = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ss?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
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
            let Qs;
            if (ss = ss || this.Tss, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Qs = this._parentContainer.postProcesses.indexOf(this), Qs > -1 && this._parentContainer.postProcesses.splice(Qs, 1), this._parentContainer = null), Qs = this._engine.postProcesses.indexOf(this), -1 !== Qs && this._engine.postProcesses.splice(Qs, 1), this.sV.notifyObservers(), ss) {
              if (ss.detachPostProcess(this), Qs = ss._postProcesses.indexOf(this), 0 === Qs && ss._postProcesses.length > 0) {
                const ss = this.Tss._getFirstPostProcess();
                ss && ss.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ss = vs.e.Serialize(this),
              Qs = this.getCamera() || this._scene && this._scene.activeCamera;
            return ss.customType = "BABYLON." + this.getClassName(), ss.cameraId = Qs ? Qs.id : null, ss.reusable = this._reusable, ss.textureType = this._textureType, ss.fragmentUrl = this._fragmentUrl, ss.parameters = this._parameters, ss.samplers = this._samplers, ss.uniformBuffers = this._uniformBuffers, ss.options = this._options, ss.defines = this._postProcessDefines, ss.textureFormat = this._textureFormat, ss.vertexUrl = this._vertexUrl, ss.indexParameters = this._indexParameters, ss
          }
          clone() {
            const Qs = this.serialize();
            Qs._engine = this._engine, Qs.cameraId = null;
            const fs = ss.Parse(Qs, this._scene, "");
            return fs ? (fs.onActivateObservable = this.onActivateObservable.clone(), fs.onSizeChangedObservable = this.onSizeChangedObservable.clone(), fs.onApplyObservable = this.onApplyObservable.clone(), fs.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), fs.onAfterRenderObservable = this.onAfterRenderObservable.clone(), fs._prePassEffectConfiguration = this._prePassEffectConfiguration, fs) : null
          }
          static Parse(ss, Qs, fs) {
            const Ts = (0, Us.d)(ss.customType);
            if (!Ts || !Ts._Parse) return null;
            const ws = Qs ? Qs.getCameraById(ss.cameraId) : null;
            return Ts._Parse(ss, ws, Qs, fs)
          }
          static _Parse(Qs, fs, Ts, ws) {
            return vs.e.Parse((() => new ss(Qs.name, Qs.fragmentUrl, Qs.parameters, Qs.samplers, Qs.options, fs, Qs.renderTargetSamplingMode, Qs._engine, Qs.reusable, Qs.defines, Qs.textureType, Qs.vertexUrl, Qs.indexParameters, !1, Qs.textureFormat)), Qs, Ts, ws)
          }
        }, (() => {
          const fs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qs = [(0, Fs.J)()], ls = [(0, Fs.J)()], Hs = [(0, Fs.J)()], Os = [(0, Fs.J)()], As = [(0, Fs.J)()], ys = [(0, Fs.q)()], es = [(0, Fs.J)()], ns = [(0, Fs.J)()], Ns = [(0, Fs.J)()], cs = [(0, Fs.J)()], Gs = [(0, Fs.J)()], Cs = [(0, Fs.J)()], ks = [(0, Fs.J)()], hs = [(0, Fs.J)()], Zs = [(0, Fs.J)("samples")], Ls = [(0, Fs.J)()], (0, Ts.i)(ss, null, ls, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name
            },
            metadata: fs
          }, null, ds), (0, Ts.i)(ss, null, Ns, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaMode" in ss,
              get: ss => ss.alphaMode
            },
            metadata: fs
          }, null, ds), (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ss => "uniqueId" in ss,
              get: ss => ss.uniqueId,
              set: (ss, Qs) => {
                ss.uniqueId = Qs
              }
            },
            metadata: fs
          }, ts, rs), (0, Ts.i)(null, null, Hs, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ss => "width" in ss,
              get: ss => ss.width,
              set: (ss, Qs) => {
                ss.width = Qs
              }
            },
            metadata: fs
          }, us, Is), (0, Ts.i)(null, null, Os, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ss => "height" in ss,
              get: ss => ss.height,
              set: (ss, Qs) => {
                ss.height = Qs
              }
            },
            metadata: fs
          }, ps, xs), (0, Ts.i)(null, null, As, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "renderTargetSamplingMode" in ss,
              get: ss => ss.renderTargetSamplingMode,
              set: (ss, Qs) => {
                ss.renderTargetSamplingMode = Qs
              }
            },
            metadata: fs
          }, qs, ms), (0, Ts.i)(null, null, ys, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "clearColor" in ss,
              get: ss => ss.clearColor,
              set: (ss, Qs) => {
                ss.clearColor = Qs
              }
            },
            metadata: fs
          }, is, Vs), (0, Ts.i)(null, null, es, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoClear" in ss,
              get: ss => ss.autoClear,
              set: (ss, Qs) => {
                ss.autoClear = Qs
              }
            },
            metadata: fs
          }, Es, zs), (0, Ts.i)(null, null, ns, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceAutoClearInAlphaMode" in ss,
              get: ss => ss.forceAutoClearInAlphaMode,
              set: (ss, Qs) => {
                ss.forceAutoClearInAlphaMode = Qs
              }
            },
            metadata: fs
          }, Ys, gs), (0, Ts.i)(null, null, cs, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaConstants" in ss,
              get: ss => ss.alphaConstants,
              set: (ss, Qs) => {
                ss.alphaConstants = Qs
              }
            },
            metadata: fs
          }, bs, Ws), (0, Ts.i)(null, null, Gs, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "enablePixelPerfectMode" in ss,
              get: ss => ss.enablePixelPerfectMode,
              set: (ss, Qs) => {
                ss.enablePixelPerfectMode = Qs
              }
            },
            metadata: fs
          }, Xs, Rs), (0, Ts.i)(null, null, Cs, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceFullscreenViewport" in ss,
              get: ss => ss.forceFullscreenViewport,
              set: (ss, Qs) => {
                ss.forceFullscreenViewport = Qs
              }
            },
            metadata: fs
          }, Ps, os), (0, Ts.i)(null, null, ks, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "scaleMode" in ss,
              get: ss => ss.scaleMode,
              set: (ss, Qs) => {
                ss.scaleMode = Qs
              }
            },
            metadata: fs
          }, Ss, sQ), (0, Ts.i)(null, null, hs, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ss => "alwaysForcePOT" in ss,
              get: ss => ss.alwaysForcePOT,
              set: (ss, Qs) => {
                ss.alwaysForcePOT = Qs
              }
            },
            metadata: fs
          }, QQ, fQ), (0, Ts.i)(null, null, Zs, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ss => "_samples" in ss,
              get: ss => ss._samples,
              set: (ss, Qs) => {
                ss._samples = Qs
              }
            },
            metadata: fs
          }, TQ, wQ), (0, Ts.i)(null, null, Ls, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ss => "adaptScaleToCurrentViewport" in ss,
              get: ss => ss.adaptScaleToCurrentViewport,
              set: (ss, Qs) => {
                ss.adaptScaleToCurrentViewport = Qs
              }
            },
            metadata: fs
          }, DQ, KQ), fs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fs
          })
        })(), ss
      })(),
      As = !1;

    function Ms() {
      As || (As = !0, Hs.c.prototype.setTextureFromPostProcess = function(ss, Qs, fs) {
        let Ts = null;
        Qs && (Qs._forcedOutputTexture ? Ts = Qs._forcedOutputTexture : Qs._textures.data[Qs._currentRenderTextureInd] && (Ts = Qs._textures.data[Qs._currentRenderTextureInd])), this._bindTexture(ss, Ts?.texture ?? null, fs)
      }, Hs.c.prototype.setTextureFromPostProcessOutput = function(ss, Qs, fs) {
        this._bindTexture(ss, Qs?._outputTexture?.texture ?? null, fs)
      }, ls.c.prototype.setTextureFromPostProcess = function(ss, Qs) {
        this._engine.setTextureFromPostProcess(this._samplers[ss], Qs, ss)
      }, ls.c.prototype.setTextureFromPostProcessOutput = function(ss, Qs) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ss], Qs, ss)
      }, (0, Us.h)("BABYLON.PostProcess", Os))
    }
  },
  54679: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks,
      f: () => Ds
    });
    var Ts = fs(54657),
      ws = fs(39074);
    class Ds extends Ts.g {
      _gatherImports(ss, Qs) {
        ss ? (this._webGPUReady = !0, Qs.push(Promise.all([fs.e(694).then((() => fs(65342)))]))) : Qs.push(Promise.all([fs.e(695).then((() => fs(65348)))])), super._gatherImports(ss, Qs)
      }
      constructor(ss) {
        let Qs = arguments.length > 2 ? arguments[2] : void 0;
        const fs = {
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || ws.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Ds.FragmentUrl,
          ...Qs
        };
        fs.engine || (fs.engine = ws.c.LastCreatedEngine), super(fs)
      }
    }
    Ds.FragmentUrl = "pass";
    class Ks extends Ts.g {
      _gatherImports(ss, Qs) {
        ss ? (this._webGPUReady = !0, Qs.push(Promise.all([fs.e(696).then((() => fs(65352)))]))) : Qs.push(Promise.all([fs.e(697).then((() => fs(65354)))])), super._gatherImports(ss, Qs)
      }
      constructor(ss) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || ws.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Ks.FragmentUrl,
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
    Ks.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);