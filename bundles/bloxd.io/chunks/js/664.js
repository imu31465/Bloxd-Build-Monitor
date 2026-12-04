export const id = 664;
export const ids = [664];
export const modules = {
  56714: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => is
    });
    var fs = xs(40298),
      Bs = xs(40273),
      Gs = xs(44225),
      Ys = xs(43875),
      Xs = xs(43652),
      rs = xs(42004),
      Es = xs(43853),
      qs = xs(43886),
      Ns = xs(40280),
      Ks = xs(43621),
      ws = xs(43834),
      Ls = xs(43916);
    class Vs {
      get renderList() {
        return this._renderList
      }
      set renderList(ss) {
        this._renderList !== ss && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ss && (this._unObserveRenderList = (0, Ns.i)(ss, this._renderListHasChanged)), this._renderList = ss)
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
              const ds = this._renderPassIds[ss];
              this._engine._renderPassNames[ds] = `${this._name}#${ss}`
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
      setMaterialForRendering(ss, ds) {
        let xs;
        xs = Array.isArray(ss) ? ss : [ss];
        for (let fs = 0; fs < xs.length; ++fs)
          for (let ss = 0; ss < this.options.numPasses; ++ss) {
            let Bs = xs[fs];
            xs[fs].J_ && (Bs = xs[fs].VEs), Bs.setMaterialForRenderPass(this._renderPassIds[ss], void 0 !== ds ? Array.isArray(ds) ? ds[ss] : ds : void 0)
          }
      }
      _freezeActiveMeshes(ss) {
        this._freezeActiveMeshesCancel = (0, Ks.e)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ss)
            for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ss, ds) => {
          this._freezeActiveMeshesCancel = null, ds ? (rs.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ss && rs.d.Error(ss)) : (rs.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ss && (rs.d.Error(ss), ss.stack && rs.d.Error(ss.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ss, ds, xs) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ss, ds) => {
          const xs = this._renderList ? this._renderList.length : 0;
          if (0 === ds && xs > 0 || 0 === xs)
            for (const fs of this._scene.meshes) fs._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new fs.c, this.onAfterRenderObservable = new fs.c, this.onBeforeRenderingManagerRenderObservable = new fs.c, this.onAfterRenderingManagerRenderObservable = new fs.c, this.onInitRenderingObservable = new fs.c, this.onFinishRenderingObservable = new fs.c, this.onFastPathRenderObservable = new fs.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new ws.c(256), this._activeBoundingBoxes = new ws.c(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ss, this._scene = ds, this._engine = this._scene.IK(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...xs
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new qs.b(ds), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ss of this._scene.lights) ss.getTypeID() === Ls.d.LIGHTTYPEID_CLUSTERED_CONTAINER && ss.isSupported && ss._updateBatches(this.activeCamera).render()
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
      _createSceneUBO(ss, ds) {
        const xs = this._scene.IK(),
          fs = new Es.c(xs, void 0, ds, ss, void 0, !1);
        return fs.addUniform("viewProjection", 16), ds && fs.addUniform("viewProjectionR", 16), fs.addUniform("view", 16), fs.addUniform("projection", 16), fs.addUniform("vEyePosition", 4), fs.addUniform("inverseProjection", 16), fs
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ss = this._engine._currentRenderTarget,
          ds = !(!ss || !ss.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ss = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ss} for ${this.name}`, ds)), this._sceneUBOIsMultiview.push(ds)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== ds && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, ds), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = ds);
        const xs = this._sceneUBOs[this._currentSceneUBOIndex++];
        return xs.unbindEffect(), xs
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
      isReadyForRendering(ss, ds) {
        this.prepareRenderList(), this.initRender(ss, ds);
        const xs = this._checkReadiness();
        return this.finishRender(), xs
      }
      prepareRenderList() {
        const ss = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let ds = 0; ds < this._waitingRenderList.length; ds++) {
              const xs = this._waitingRenderList[ds],
                fs = ss.getMeshById(xs);
              fs && this.renderList.push(fs)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ss = this._scene.meshes;
          for (let ds = 0; ds < ss.length; ds++) {
            const xs = ss[ds];
            this.renderListPredicate(xs) && this.renderList.push(xs)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ss, ds) {
        const xs = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), xs && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(xs.getViewMatrix(), xs.getProjectionMatrix(!0)), this._scene._activeCamera = xs, this._engine.setViewport(xs.rigParent ? xs.rigParent.viewport : xs.viewport, ss, ds)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ss = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ss.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ss._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ss.activeCamera && ss.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ss.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ss], this.onBeforeRenderObservable.notifyObservers(ss);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ss);
        else {
          const ds = this._prepareRenderingManager(ss),
            xs = this._scene.getOutlineRenderer?.(),
            fs = xs?.enabled;
          xs && (xs.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ss), this._renderingManager.render(this.customRenderFunction, ds, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ss), xs && (xs.enabled = fs)
        }
        ds || this.onAfterRenderObservable.notifyObservers(ss), this._engine.currentRenderPassId = xs
      }
      _checkReadiness() {
        const ss = this._scene,
          ds = this._engine.currentRenderPassId;
        let xs = !0;
        ss.getViewMatrix() || ss.updateTransformMatrix();
        const fs = this.options.numPasses;
        for (let Bs = 0; Bs < fs && xs; Bs++) {
          const ds = this.renderList ? this.renderList : ss.frameGraph ? ss.meshes : ss.getActiveMeshes().data,
            Gs = this.renderList || ss.frameGraph ? ds.length : ss.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Bs], this.onBeforeRenderObservable.notifyObservers(Bs);
          let Ys = null,
            Xs = Gs;
          this.getCustomRenderList && (Ys = this.getCustomRenderList(Bs, ds, Gs), Ys && (Xs = Ys.length)), Ys || (Ys = ds), this.options.doNotChangeAspectRatio || ss.updateTransformMatrix(!0);
          for (let ss = 0; ss < Xs && xs; ++ss) {
            const ds = Ys[ss];
            if (!ds.isEnabled() || ds.isBlocked || !ds.isVisible || !ds.KU) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(ds, this.refreshRate, !0)) {
                xs = !1;
                continue
              }
            } else if (!ds.isReady(!0)) {
              xs = !1;
              continue
            }
            let fs = ds._edgesRenderer,
              Bs = ds.hasThinInstances;
            if (ds.J_) {
              const ss = ds.VEs;
              ss.edgesShareWithInstances && ss._edgesRenderer?.isEnabled && (fs = ss._edgesRenderer, Bs = !0)
            } else ds.LEs && ds.edgesShareWithInstances && (Bs = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && fs?.isEnabled && (fs.isReady(Bs) || (xs = !1))
          }
          if (this.renderParticles && ss.particlesEnabled) {
            const ds = this.particleSystemList || ss.pU;
            for (const ss of ds) ss.isReady() || (xs = !1)
          }
          if (this.renderSprites && ss.spritesEnabled) {
            const ds = this.spriteManagerList || ss.spriteManagers;
            if (ds)
              for (const fs of ds) ss.activeCamera && 0 === (fs.layerMask & ss.activeCamera.layerMask) || fs.isReady && !fs.isReady() && (xs = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Bs), fs > 1 && (ss.incrementRenderId(), ss.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = ds, xs
      }
      _prepareRenderingManager() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = this._scene;
        let fs, Bs, Gs = null;
        const Ys = this.renderList ? this.renderList : xs.frameGraph ? xs.meshes : xs.getActiveMeshes().data,
          Xs = this.renderList || xs.frameGraph ? Ys.length : xs.getActiveMeshes().length;
        if (this.getCustomRenderList && (Gs = this.getCustomRenderList(ss, Ys, Xs)), Gs) fs = Gs.length, Bs = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !ds && !this._engine.isWebGPU) return Ys;
          this._defaultRenderListPrepared = !0, Gs = Ys, fs = Xs, Bs = !this.renderList || this.forceLayerMaskCheck
        }
        const rs = xs.activeCamera,
          Es = this.cameraForLOD ?? rs,
          qs = xs.getBoundingBoxRenderer?.();
        if (xs._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && qs) {
            qs.reset();
            for (let ss = 0; ss < this._activeBoundingBoxes.length; ss++) {
              const ds = this._activeBoundingBoxes.data[ss];
              qs.renderList.push(ds)
            }
          }
          return Gs
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), qs && qs.reset(), this.renderMeshes) {
          const ss = xs.getRenderId(),
            ds = xs.getFrameId();
          for (let Ys = 0; Ys < fs; Ys++) {
            const fs = Gs[Ys];
            if (fs && !fs.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(fs, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!fs.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Gs, Ys;
              if (Es) {
                const ss = fs._internalAbstractMeshDataInfo._currentLOD.get(Es);
                ss && ss[1] === ds ? Gs = ss[0] : (Gs = xs.customLODSelector ? xs.customLODSelector(fs, Es) : fs.getLOD(Es), ss ? (ss[0] = Gs, ss[1] = ds) : fs._internalAbstractMeshDataInfo._currentLOD.set(Es, [Gs, ds]))
              } else Gs = fs;
              if (!Gs) continue;
              if (Gs !== fs && 0 !== Gs.billboardMode && Gs.computeWorldMatrix(), Gs._preActivateForIntermediateRendering(ss), Ys = !(!Bs || !rs) && 0 === (fs.layerMask & rs.layerMask), fs.isEnabled() && fs.isVisible && fs.KU && !Ys) {
                if (this._activeMeshes.push(fs), Gs._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Gs !== fs && Gs._activate(ss, !0), this.enableBoundingBoxRendering && qs && qs._preActiveMesh(fs), fs._activate(ss, !0) && fs.KU.length) {
                  fs.J_ ? fs._internalAbstractMeshDataInfo._actAsRegularMesh && (Gs = fs) : Gs._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Gs._internalAbstractMeshDataInfo._isActiveIntermediate = !0, xs._prepareSkeleton(Gs);
                  for (let ss = 0; ss < Gs.KU.length; ss++) {
                    const ds = Gs.KU[ss];
                    this.enableBoundingBoxRendering && qs && qs._evaluateSubMesh(fs, ds), this._renderingManager.dispatch(ds, Gs)
                  }
                }
                fs._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && qs && ds)
          for (let Ns = 0; Ns < qs.renderList.length; Ns++) {
            const ss = qs.renderList.data[Ns];
            this._activeBoundingBoxes.push(ss)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ss = this.particleSystemList || xs.pU;
          for (let ds = 0; ds < ss.length; ds++) {
            const xs = ss[ds],
              fs = xs.emitter;
            xs.isStarted() && fs && (!fs.position || fs.isEnabled()) && this._renderingManager.dispatchParticles(xs)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Gs
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ss, ds, xs, fs)
      }
      setRenderingAutoClearDepthStencil(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ss, ds, xs, fs), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ss = new Vs(this.name, this._scene, this.options);
        return this.renderList && (ss.renderList = this.renderList.slice(0)), ss
      }
      dispose() {
        const ss = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          ds = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let xs = 0; xs < ds; xs++) {
          const ds = ss[xs];
          ds && void 0 !== ds.getMaterialForRenderPass(this.renderPassId) && ds.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const xs of this._sceneUBOs) xs.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === Vs.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Vs.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    Vs.REFRESHRATE_RENDER_ONCE = 0, Vs.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Vs.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Fs = xs(43610);
    class is extends Gs.i {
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
      setMaterialForRendering(ss, ds) {
        this._objectRenderer.setMaterialForRendering(ss, ds)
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
        const ds = this.x_();
        ds && ds.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ss, ds, xs) {
        let Ys, Xs, Es = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          qs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ns = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          ws = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Gs.i.TRILINEAR_SAMPLINGMODE,
          Ls = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Fs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          is = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Os = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          ps = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          us = arguments.length > 13 ? arguments[13] : void 0,
          gs = arguments.length > 14 ? arguments[14] : void 0,
          es = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Rs = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Ss = !0,
          bs = !1;
        if ("object" === typeof Es) {
          const ss = Es;
          Es = !!ss.generateMipMaps, qs = ss.doNotChangeAspectRatio ?? !0, Ns = ss.type ?? 0, Ks = !!ss.isCube, ws = ss.samplingMode ?? Gs.i.TRILINEAR_SAMPLINGMODE, Ls = ss.generateDepthBuffer ?? !0, Fs = !!ss.generateStencilBuffer, is = !!ss.isMulti, Os = ss.format ?? 5, ps = !!ss.delayAllocation, us = ss.samples, gs = ss.creationFlags, es = !!ss.noColorAttachment, Rs = !!ss.useSRGBBuffer, Ys = ss.colorAttachment, Ss = ss.gammaSpace ?? Ss, Xs = ss.existingObjectRenderer, bs = !!ss.enableClusteredLights
        }
        if (super(null, xs, !Es, void 0, ws, void 0, void 0, void 0, void 0, Os), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new fs.c, this.onAfterUnbindObservable = new fs.c, this.onClearObservable = new fs.c, this.onResizeObservable = new fs.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Bs.o.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(xs = this.x_())) return;
        const Ws = this.x_().IK();
        this._gammaSpace = Ss, this._coordinatesMode = Gs.i.PROJECTION_MODE, this.name = ss, this.isRenderTarget = !0, this._initialSizeParameter = ds, this._dontDisposeObjectRenderer = !!Xs, this._processSizeParameter(ds), this._objectRenderer = Xs ?? new Vs(ss, xs, {
          numPasses: Ks ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: qs,
          enableClusteredLights: bs
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ss = this._scene;
          if (!this._disableEngineStages)
            for (const ds of ss._beforeRenderTargetClearStage) ds.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Ws) : this.skipInitialClear || Ws.clear(this.clearColor ?? ss.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ss.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const ds of ss._beforeRenderTargetDrawStage) ds.action(this, this._currentFaceIndex, this._currentLayer);
          Ws._debugPushGroup && Ws._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Ws._debugPopGroup && Ws._debugPopGroup(), !this._disableEngineStages)
            for (const ds of this._scene._afterRenderTargetDrawStage) ds.action(this, this._currentFaceIndex, this._currentLayer);
          const ss = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const ds of this._scene._afterRenderTargetPostProcessStage) ds.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ss), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Ws) : rs.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Ws) : this.skipInitialClear || Ws.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Ws.onResizeObservable.add((() => {})), this._generateMipMaps = !!Es, this._doNotChangeAspectRatio = qs, is || (this._renderTargetOptions = {
          generateMipMaps: Es,
          type: Ns,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Ls,
          generateStencilBuffer: Fs,
          samples: us,
          creationFlags: gs,
          noColorAttachment: es,
          useSRGBBuffer: Rs,
          colorAttachment: Ys,
          label: this.name
        }, this.samplingMode === Gs.i.NEAREST_SAMPLINGMODE && (this.wrapU = Gs.i.CLAMP_ADDRESSMODE, this.wrapV = Gs.i.CLAMP_ADDRESSMODE), ps || (Ks ? (this._renderTarget = xs.IK().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Gs.i.INVCUBIC_MODE, this._textureMatrix = Bs.d.Identity()) : this._renderTarget = xs.IK().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== us && (this.samples = us)))
      }
      createDepthStencilTexture() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Gs = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ss, ds, xs, fs, Bs, Gs)
      }
      _processSizeParameter(ss) {
        if (ss.ratio) {
          this._sizeRatio = ss.ratio;
          const ds = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(ds.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(ds.getRenderHeight(), this._sizeRatio)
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
          const ss = this.x_();
          if (!ss) return;
          this._postProcessManager = new Ys.b(ss), this._postProcesses = new Array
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
        const ds = this._postProcesses.indexOf(ss); - 1 !== ds && (this._postProcesses.splice(ds, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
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
        const ds = this._size.depth;
        return ds || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ss) {
        const ds = Math.max(1, this.getRenderSize() * ss);
        this.resize(ds)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ss) {
        const ds = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const xs = this.x_();
        xs && (this._processSizeParameter(ss), this._renderTarget = ds ? xs.IK().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : xs.IK().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ss, ds)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => xs(56724))).then((ss => this._dumpTools = ss))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ss = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ss
      }
      _render() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = this.x_();
        if (!xs) return;
        void 0 !== this.useCameraPostProcesses && (ss = this.useCameraPostProcesses);
        const fs = xs.IK();
        if (fs._debugPushGroup && fs._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Bs = 0; Bs < 6; Bs++) this._renderToTarget(Bs, ss, ds), xs.incrementRenderId(), xs.resetCachedMaterial();
          else this._renderToTarget(0, ss, ds);
        else
          for (let Bs = 0; Bs < this.getRenderLayers(); Bs++) this._renderToTarget(0, ss, ds, Bs), xs.incrementRenderId(), xs.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), fs._debugPopGroup && fs._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ss, ds) {
        const xs = ss * ds,
          fs = (0, Xs.s)(xs + 16384 / (128 + xs));
        return Math.min((0, Xs.e)(ss), fs)
      }
      _bindFrameBuffer() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xs = this.x_();
        if (!xs) return;
        const fs = xs.IK();
        this._renderTarget && fs.bindFramebuffer(this._renderTarget, this.isCube ? ss : void 0, void 0, void 0, this.ignoreCameraViewport, 0, ds)
      }
      _unbindFrameBuffer(ss, ds) {
        this._renderTarget && ss.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(ds)
        }))
      }
      _prepareFrame(ss, ds, xs, fs) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(ds, xs) : fs && ss.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(ds, xs)
      }
      _renderToTarget(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Bs = this.x_();
        if (!Bs) return;
        const Gs = Bs.IK();
        this._currentFaceIndex = ss, this._currentLayer = fs, this._currentUseCameraPostProcess = ds, this._currentDumpForDebug = xs, this._prepareFrame(Bs, ss, fs, ds), this._objectRenderer.render(ss + fs, !0), this._unbindFrameBuffer(Gs, ss), this._texture && this.isCube && 5 === ss && Gs.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ss, ds, xs, fs)
      }
      setRenderingAutoClearDepthStencil(ss, ds) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ss, ds)
      }
      clone() {
        const ss = this.getSize(),
          ds = new is(this.name, ss, this.x_(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return ds.hasAlpha = this.hasAlpha, ds.level = this.level, ds.coordinatesMode = this.coordinatesMode, this.renderList && (ds.renderList = this.renderList.slice(0)), ds
      }
      serialize() {
        if (!this.name) return null;
        const ss = super.serialize();
        if (ss.renderTargetSize = this.getRenderSize(), ss.renderList = [], this.renderList)
          for (let ds = 0; ds < this.renderList.length; ds++) ss.renderList.push(this.renderList[ds].id);
        return ss
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.x_().IK().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ss = this.x_();
        if (!ss) return;
        let ds = ss.customRenderTargets.indexOf(this);
        ds >= 0 && ss.customRenderTargets.splice(ds, 1);
        for (const xs of ss.cameras) ds = xs.customRenderTargets.indexOf(this), ds >= 0 && xs.customRenderTargets.splice(ds, 1);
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
    is.REFRESHRATE_RENDER_ONCE = Vs.REFRESHRATE_RENDER_ONCE, is.REFRESHRATE_RENDER_ONEVERYFRAME = Vs.REFRESHRATE_RENDER_ONEVERYFRAME, is.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Vs.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(is.prototype, "noPrePassRenderer") || Object.defineProperty(is.prototype, "noPrePassRenderer", (0, Fs.f)("RenderTargetTexture", "noPrePassRenderer"))
  },
  56708: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Es,
      d: () => qs
    });
    var fs = xs(43867),
      Bs = xs(41336),
      Gs = xs(40298),
      Ys = xs(43576),
      Xs = xs(44051);
    const rs = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Es {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rs;
        this._fullscreenViewport = new Bs.c(0, 0, 1, 1);
        const xs = ds.positions ?? rs.positions,
          Gs = ds.indices ?? rs.indices;
        this.engine = ss, this._vertexBuffers = {
          [fs.l.PositionKind]: new fs.l(ss, xs, fs.l.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ss.createIndexBuffer(Gs), this._indexBufferLength = Gs.length, this._onContextRestoredObserver = ss.mK.add((() => {
          this._indexBuffer = ss.createIndexBuffer(Gs);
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = ds, this.engine.stencilState.stencilTest = xs, this.engine.enableEffect(ss.drawWrapper), this.bindBuffers(ss.effect), ss.onApplyObservable.notifyObservers({})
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ss.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const xs = null === ds ? null : this._isRenderTargetTexture(ds) ? ds.renderTarget : ds;
        xs && this.engine.bindFramebuffer(xs), this.applyEffectWrapper(ss), this.draw(), xs && this.engine.unBindFramebuffer(xs), this.restoreStates()
      }
      dispose() {
        const ss = this._vertexBuffers[fs.l.PositionKind];
        ss && (ss.dispose(), delete this._vertexBuffers[fs.l.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.mK.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class qs {
      static RegisterShaderCodeProcessing(ss, ds) {
        ds ? qs._CustomShaderCodeProcessing[ss ?? ""] = ds : delete qs._CustomShaderCodeProcessing[ss ?? ""]
      }
      static _GetShaderCodeProcessing(ss) {
        return qs._CustomShaderCodeProcessing[ss] ?? qs._CustomShaderCodeProcessing[""]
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
        this.alphaMode = 0, this.onEffectCreatedObservable = new Gs.c(void 0, !0), this.onApplyObservable = new Gs.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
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
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.mK.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Xs.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const ds = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, ds, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Bs = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Bs && this._importPromises.push(...Bs);
        const Gs = this.options.engine.isWebGPU && !qs.ForceGLSL;
        this._gatherImports(Gs, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Gs && this._webGPUReady ? xs.e(717).then((() => xs(67318))) : xs.e(706).then((() => xs(67190)))), void 0 !== fs && fs(Gs, this._importPromises), Gs && this._webGPUReady && (this.options.shaderLanguage = 1), ss || this.updateEffect(ds)
      }
      updateEffect() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fs = arguments.length > 3 ? arguments[3] : void 0,
          Bs = arguments.length > 4 ? arguments[4] : void 0,
          Gs = arguments.length > 5 ? arguments[5] : void 0,
          Xs = arguments.length > 6 ? arguments[6] : void 0,
          rs = arguments.length > 7 ? arguments[7] : void 0;
        const Es = qs._GetShaderCodeProcessing(this.name);
        if (Es?.defineCustomBindings) {
          const fs = ds?.slice() ?? [];
          fs.push(...this.options.uniforms);
          const Bs = xs?.slice() ?? [];
          Bs.push(...this.options.samplers), ss = Es.defineCustomBindings(this.name, ss, fs, Bs), ds = fs, xs = Bs
        }
        this.options.defines = ss || "";
        const Ns = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let Ks;
        Ks = this.options.extraInitializationsAsync ? async () => {
          await (Ns?.()), await this.options.extraInitializationsAsync()
        }: Ns, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Xs ?? this._shaderPath.vertex,
          fragment: rs ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: ds || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: xs || this.options.samplers,
          defines: null !== ss ? ss : "",
          fallbacks: null,
          onCompiled: Bs ?? this.options.onCompiled,
          onError: Gs ?? null,
          indexParameters: fs || this.options.indexParameters,
          processCodeAfterIncludes: Es?.processCodeAfterIncludes ? (ss, ds) => Es.processCodeAfterIncludes(this.name, ss, ds) : null,
          processFinalCode: Es?.processFinalCode ? (ss, ds) => Es.processFinalCode(this.name, ss, ds) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: Ks
        }, this.options.engine) : this._drawWrapper.effect = new Ys.e(this._shaderPath, this.options.attributeNames, ds || this.options.uniforms, xs || this.options.samplerNames, this.options.engine, ss, void 0, Bs || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, Ks), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ss && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), qs._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.IK().mK.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    qs.ForceGLSL = !1, qs._CustomShaderCodeProcessing = {}
  },
  56724: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      Dispose: () => Os,
      DumpData: () => is,
      DumpDataAsync: () => Fs,
      DumpFramebuffer: () => Vs,
      DumpTools: () => ps,
      EncodeImageAsync: () => Ls,
      RegisterDumpTools: () => gs
    });
    var fs = xs(43720),
      Bs = xs(56708),
      Gs = xs(43823),
      Ys = xs(40301),
      Xs = xs(40293),
      rs = xs(42004),
      Es = xs(43777),
      qs = xs(43723);
    let Ns = null;
    async function Ks() {
      return Ns || (Ns = async function() {
        const ss = Xs.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ss instanceof OffscreenCanvas && rs.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: ds
        } = await Promise.resolve().then((() => xs(43569)));
        if (!ds.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const fs = new ds(ss, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Xs.c.Instances.pop(), Xs.c.OnEnginesDisposedObservable.add((ss => {
          fs && ss !== fs && !fs.vy && 0 === Xs.c.Instances.length && Os()
        })), fs.getCaps().parallelShaderCompile = void 0;
        const Gs = new Bs.c(fs),
          {
            passPixelShader: Ys
          } = await xs.e(725).then((() => xs(67366))),
          Es = new Bs.d({
            engine: fs,
            name: Ys.name,
            fragmentShader: Ys.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ss,
          dumpEngine: {
            engine: fs,
            renderer: Gs,
            wrapper: Es
          }
        }
      }()), await Ns
    }
    let ws = (() => {
      var ss;
      let ds, xs = [];
      return ss = class {
        static async EncodeImageAsync(ss, ds, xs, fs, Bs, Ys) {
          const Xs = await Ks(),
            rs = Xs.dumpEngine;
          rs.engine.setSize(ds, xs, !0);
          const Es = rs.engine.createRawTexture(ss, ds, xs, 5, !1, !Bs, 1);
          return rs.renderer.setViewport(), rs.renderer.applyEffectWrapper(rs.wrapper), rs.wrapper.effect._bindTexture("textureSampler", Es), rs.renderer.draw(), Es.dispose(), await new Promise(((ss, ds) => {
            Gs.f.ToBlob(Xs.canvas, (xs => {
              xs ? ss(xs) : ds(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), fs, Ys)
          }))
        }
      }, (() => {
        const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [qs.h], (0, fs.h)(ss, null, ds, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ss => "EncodeImageAsync" in ss,
            get: ss => ss.EncodeImageAsync
          },
          metadata: Bs
        }, null, xs), Bs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Bs
        }), (0, fs.l)(ss, xs)
      })(), ss
    })();
    const Ls = ws.EncodeImageAsync;
    async function Vs(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Gs = arguments.length > 5 ? arguments[5] : void 0,
        Ys = arguments.length > 6 ? arguments[6] : void 0;
      const Xs = await xs.readPixels(0, 0, ss, ds);
      is(ss, ds, new Uint8Array(Xs.buffer), fs, Bs, Gs, !0, void 0, Ys)
    }
    async function Fs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Bs = arguments.length > 4 ? arguments[4] : void 0,
        Xs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        qs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ns = arguments.length > 7 ? arguments[7] : void 0;
      if (xs instanceof Float32Array) {
        const ss = new Uint8Array(xs.length);
        let ds = xs.length;
        for (; ds--;) {
          const fs = xs[ds];
          ss[ds] = Math.round(255 * (0, Ys.Clamp)(fs))
        }
        xs = ss
      }
      const Ks = await ws.EncodeImageAsync(xs, ss, ds, fs, Xs, Ns);
      void 0 !== Bs && Gs.f.DownloadBlob(Ks, Bs), Ks.type !== fs && rs.d.Warn(`DumpData: The requested mimeType '${fs}' is not supported. The result has mimeType '${Ks.type}' instead.`);
      const Ls = await Ks.arrayBuffer();
      return qs ? Ls : `data:${fs};base64,${(0,Es.j)(Ls)}`
    }

    function is(ss, ds, xs, fs) {
      let Bs = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Bs || fs || (Bs = ""), Fs(ss, ds, xs, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Bs, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ss => {
        fs && fs(ss)
      }))
    }

    function Os() {
      Ns && (Ns?.then((ss => {
        ss.canvas instanceof HTMLCanvasElement && ss.canvas.remove(), ss.dumpEngine && (ss.dumpEngine.engine.dispose(), ss.dumpEngine.renderer.dispose(), ss.dumpEngine.wrapper.dispose())
      })), Ns = null)
    }
    const ps = {
      DumpData: is,
      DumpDataAsync: Fs,
      DumpFramebuffer: Vs,
      Dispose: Os
    };
    let us = !1;

    function gs() {
      if (us) return;
      us = !0;
      Gs.f.DumpData = is, Gs.f.DumpDataAsync = Fs, Gs.f.DumpFramebuffer = Vs
    }
  },
  56712: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => ws,
      e: () => Ls,
      g: () => Vs
    });
    var fs = xs(44225),
      Bs = xs(56714),
      Gs = xs(43720),
      Ys = xs(56704),
      Xs = xs(43740),
      rs = xs(56718),
      Es = xs(43723);
    class qs extends Ys.c {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(ss, ds) {
        let xs = arguments.length > 4 ? arguments[4] : void 0;
        const fs = {
          size: "number" === typeof ds ? ds : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: xs,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...ds
        };
        super(ss, rs.g.FragmentUrl, {
          effectWrapper: "number" !== typeof ds && ds.effectWrapper ? void 0 : new rs.g(ss, xs, fs),
          ...fs
        })
      }
      static _Parse(ss, ds, xs, fs) {
        return Xs.b.Parse((() => new qs(ss.name, ss.options, ds, ss.renderTargetSamplingMode, ss._engine, ss.reusable)), ss, xs, fs)
      }
    }(() => {
      var ss;
      let ds, xs = Ys.c,
        fs = [];
      ss = class extends xs {
        get face() {
          return this._effectWrapper.face
        }
        set face(ss) {
          this._effectWrapper.face = ss
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ss, ds) {
          let xs = arguments.length > 4 ? arguments[4] : void 0;
          const Bs = {
            size: "number" === typeof ds ? ds : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: xs,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...ds
          };
          super(ss, rs.g.FragmentUrl, {
            effectWrapper: "number" !== typeof ds && ds.effectWrapper ? void 0 : new rs.c(ss, xs, Bs),
            ...Bs
          }), (0, Gs.l)(this, fs)
        }
        static _Parse(ds, xs, fs, Bs) {
          return Xs.b.Parse((() => new ss(ds.name, ds.options, xs, ds.renderTargetSamplingMode, ds._engine, ds.reusable)), ds, fs, Bs)
        }
      }, (() => {
        const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(xs[Symbol.metadata] ?? null) : void 0;
        ds = [(0, Es.I)()], (0, Gs.h)(ss, null, ds, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ss => "face" in ss,
            get: ss => ss.face
          },
          metadata: Bs
        }, null, fs), Bs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Bs
        })
      })()
    })();
    var Ns = xs(40301),
      Ks = xs(43787);

    function ws(ss, ds, xs, fs, Bs, Gs, Xs, rs) {
      const Es = ds.IK();
      return ds.isReady = !1, Bs = Bs ?? ds.samplingMode, fs = fs ?? ds.type, Gs = Gs ?? ds.format, Xs = Xs ?? ds.width, rs = rs ?? ds.height, -1 === fs && (fs = 0), new Promise((qs => {
        const Ns = new Ys.c("postprocess", ss, null, null, 1, null, Bs, Es, !1, void 0, fs, void 0, null, !1, Gs);
        Ns.externalTextureSamplerBinding = !0;
        const Ks = Es.createRenderTargetTexture({
          width: Xs,
          height: rs
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: Bs,
          type: fs,
          format: Gs
        });
        Ns.onEffectCreatedObservable.addOnce((ss => {
          ss.executeWhenCompiled((() => {
            Ns.onApply = ss => {
              ss._bindTexture("textureSampler", ds), ss.setFloat2("scale", 1, 1)
            }, xs.postProcessManager.directRender([Ns], Ks, !0), Es.restoreDefaultFramebuffer(), Es._releaseTexture(ds), Ns && Ns.dispose(), Ks._swapAndDie(ds), ds.type = fs, ds.format = 5, ds.isReady = !0, qs(ds)
          }))
        }))
      }))
    }
    async function Ls(ss, ds, Gs) {
      let Xs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        rs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        qs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(ss) {
        if (ss.isReady()) return;
        if (ss.loadingError) throw new Error(ss.errorObject?.message || `Texture ${ss.name} errored while loading.`);
        const ds = ss.onLoadObservable;
        if (ds) return await new Promise((ss => ds.addOnce((() => ss()))));
        const xs = ss._texture?.onLoadedObservable;
        if (xs) return await new Promise((ss => xs.addOnce((() => ss()))));
        throw new Error(`Cannot determine readiness of texture ${ss.name}.`)
      }(ss);
      const Ks = ss.getInternalTexture(),
        ws = ss.is3D || !!Ks?.is3D,
        {
          width: Ls,
          height: Vs
        } = ss.getSize(),
        Fs = ds ?? Ls,
        is = Gs ?? Vs;
      if (Es || ws || function(ss) {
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
        }(ss.textureFormat) || Fs !== Ls || is !== Vs) {
        if (ss.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${Es?"RTT":"compression"} is not supported.`);
        return await async function(ss, ds, Gs, Xs, rs) {
          let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const qs = ss.x_(),
            Ns = qs.IK(),
            Ks = ss.getInternalTexture(),
            ws = ss.is3D || !!Ks?.is3D;
          let Ls;
          if (Ns.isWebGPU ? ws ? await xs.e(721).then((() => xs(67347))) : ss.isCube ? await xs.e(722).then((() => xs(67353))) : await xs.e(723).then((() => xs(67356))) : ws ? await xs.e(718).then((() => xs(67327))) : ss.isCube ? await xs.e(719).then((() => xs(67331))) : await xs.e(720).then((() => xs(67340))), ws) Ls = new Ys.c("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: fs.i.NEAREST_NEAREST_MIPNEAREST,
            engine: Ns,
            shaderLanguage: Ns.isWebGPU ? 1 : 0
          });
          else if (ss.isCube) {
            const ss = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            Ls = new Ys.c("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: fs.i.NEAREST_NEAREST_MIPNEAREST,
              engine: Ns,
              defines: ss[Xs],
              shaderLanguage: Ns.isWebGPU ? 1 : 0
            })
          } else Ls = new Ys.c("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: fs.i.NEAREST_NEAREST_MIPNEAREST,
            engine: Ns,
            shaderLanguage: Ns.isWebGPU ? 1 : 0
          });
          await new Promise((ss => {
            Ls.onEffectCreatedObservable.addOnce((ds => {
              ds.executeWhenCompiled((() => {
                ss(0)
              }))
            }))
          }));
          const Vs = new Bs.c("temp", {
            width: ds,
            height: Gs
          }, qs, !1);
          Ls.onApply = function(ds) {
            ds.setTexture("textureSampler", ss), ds.setFloat("lod", rs), ds.setInt("gamma", ss.gammaSpace ? 1 : 0), ws && ds.setFloat("slice", Es)
          };
          try {
            if (Vs.renderTarget && Ks) {
              const xs = Ks.samplingMode;
              0 !== rs ? ss.updateSamplingMode(fs.i.NEAREST_NEAREST_MIPNEAREST) : ss.updateSamplingMode(fs.i.NEAREST_NEAREST), qs.postProcessManager.directRender([Ls], Vs.renderTarget, !0), ss.updateSamplingMode(xs);
              const Bs = await Ns.readPixels(0, 0, ds, Gs),
                Ys = new Uint8Array(Bs.buffer, Bs.byteOffset, Bs.byteLength);
              return Ns.unBindFramebuffer(Vs.renderTarget), Ys
            }
            throw Error("Render to texture failed.")
          } finally {
            Vs.dispose(), Ls.dispose()
          }
        }(ss, Fs, is, Xs, rs, qs)
      }
      let Os = await ss.readPixels(Xs, rs);
      if (!Os) throw new Error(`Failed to read pixels from texture ${ss.name}.`);
      if (Os instanceof Float32Array) {
        const ss = new Uint8Array(Os.length);
        let ds = Os.length;
        for (; ds--;) {
          const xs = Os[ds];
          ss[ds] = Math.round(255 * (0, Ns.Clamp)(xs))
        }
        Os = ss
      }
      const ps = Fs * is,
        us = 4 * ps;
      if (Os.length !== us) {
        const ss = 0 === ps ? 0 : Os.length / ps;
        if (1 === ss || 2 === ss || 3 === ss) {
          const ds = new Uint8Array(us);
          for (let xs = 0, fs = 0, Bs = 0; xs < ps; xs++, Bs += 4) {
            const xs = Os[fs++];
            if (1 === ss) {
              ds[Bs] = xs, ds[Bs + 1] = xs, ds[Bs + 2] = xs, ds[Bs + 3] = 255;
              continue
            }
            const Gs = Os[fs++];
            2 !== ss ? (ds[Bs] = xs, ds[Bs + 1] = Gs, ds[Bs + 2] = Os[fs++], ds[Bs + 3] = 255) : (ds[Bs] = xs, ds[Bs + 1] = Gs, ds[Bs + 2] = 0, ds[Bs + 3] = 255)
          }
          return ds
        }
      }
      return Os
    }
    const Vs = {
      CreateResizedCopy: function(ss, ds, xs) {
        let Gs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Ys = ss.x_(),
          Xs = Ys.IK(),
          rs = new Bs.c("resized" + ss.name, {
            width: ds,
            height: xs
          }, Ys, !ss.noMipmap, !0, ss._texture.type, !1, ss.samplingMode, !1);
        rs.wrapU = ss.wrapU, rs.wrapV = ss.wrapV, rs.uOffset = ss.uOffset, rs.vOffset = ss.vOffset, rs.uScale = ss.uScale, rs.vScale = ss.vScale, rs.uAng = ss.uAng, rs.vAng = ss.vAng, rs.wAng = ss.wAng, rs.coordinatesIndex = ss.coordinatesIndex, rs.level = ss.level, rs.anisotropicFilteringLevel = ss.anisotropicFilteringLevel, rs._texture.isReady = !1, ss.wrapU = fs.i.CLAMP_ADDRESSMODE, ss.wrapV = fs.i.CLAMP_ADDRESSMODE;
        const Es = new qs("pass", 1, null, Gs ? fs.i.BILINEAR_SAMPLINGMODE : fs.i.NEAREST_SAMPLINGMODE, Xs, !1, 0);
        return Es.externalTextureSamplerBinding = !0, Es.onEffectCreatedObservable.addOnce((ds => {
          ds.executeWhenCompiled((() => {
            Es.onApply = function(ds) {
              ds.setTexture("textureSampler", ss)
            };
            const ds = rs.renderTarget;
            ds && (Ys.postProcessManager.directRender([Es], ds), Xs.unBindFramebuffer(ds), rs.disposeFramebufferObjects(), Es.dispose(), rs.getInternalTexture().isReady = !0)
          }))
        })), rs
      },
      ApplyPostProcess: ws,
      ToHalfFloat: Ks.k,
      FromHalfFloat: Ks.e,
      GetTextureDataAsync: Ls
    }
  },
  56704: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ls
    });
    var fs = xs(43720),
      Bs = xs(43834),
      Gs = xs(40298),
      Ys = xs(40273),
      Xs = xs(43576),
      rs = xs(43723),
      Es = xs(43740),
      qs = xs(40317),
      Ns = xs(43623),
      Ks = xs(43652),
      ws = xs(56708);
    let Ls = (() => {
        var ss;
        let ds, Xs, Ns, Ls, Vs, is, Os, ps, us, gs, es, Rs, Ss, bs, Ws, cs, Hs = [],
          vs = [],
          Us = [],
          Ts = [],
          ys = [],
          Zs = [],
          Cs = [],
          As = [],
          zs = [],
          as = [],
          ls = [],
          os = [],
          ms = [],
          Is = [],
          Qs = [],
          ks = [],
          Ps = [],
          ns = [],
          Ms = [],
          ts = [],
          hs = [],
          Ds = [],
          sj = [],
          jj = [],
          dj = [],
          xj = [],
          fj = [],
          Jj = [],
          Bj = [];
        return ss = class {
          static get ForceGLSL() {
            return ws.d.ForceGLSL
          }
          static set ForceGLSL(ss) {
            ws.d.ForceGLSL = ss
          }
          static RegisterShaderCodeProcessing(ss, ds) {
            ws.d.RegisterShaderCodeProcessing(ss, ds)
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
            return this.Fds
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.Bfs(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(ds, xs, Xs, rs, Es, qs) {
            let Ns = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              Ks = arguments.length > 7 ? arguments[7] : void 0,
              Ls = arguments.length > 8 ? arguments[8] : void 0,
              Vs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              is = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              Os = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              ps = arguments.length > 12 ? arguments[12] : void 0,
              us = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              gs = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              es = arguments.length > 15 ? arguments[15] : void 0,
              Rs = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, fs.l)(this, Hs), null), this.uniqueId = (0, fs.l)(this, vs, void 0), this.width = ((0, fs.l)(this, Us), (0, fs.l)(this, Ts, -1)), this.height = ((0, fs.l)(this, ys), (0, fs.l)(this, Zs, -1)), this.nodeMaterialSource = ((0, fs.l)(this, Cs), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, fs.l)(this, As, void 0), this.clearColor = ((0, fs.l)(this, zs), (0, fs.l)(this, as, void 0)), this.autoClear = ((0, fs.l)(this, ls), (0, fs.l)(this, os, !0)), this.forceAutoClearInAlphaMode = ((0, fs.l)(this, ms), (0, fs.l)(this, Is, !1)), this.alphaConstants = ((0, fs.l)(this, Qs), (0, fs.l)(this, ks, void 0)), this.animations = ((0, fs.l)(this, Ps), []), this.enablePixelPerfectMode = (0, fs.l)(this, ns, !1), this.forceFullscreenViewport = ((0, fs.l)(this, Ms), (0, fs.l)(this, ts, !0)), this.inspectableCustomProperties = (0, fs.l)(this, hs), this.scaleMode = (0, fs.l)(this, Ds, 1), this.alwaysForcePOT = ((0, fs.l)(this, sj), (0, fs.l)(this, jj, !1)), this._samples = ((0, fs.l)(this, dj), (0, fs.l)(this, xj, 1)), this.adaptScaleToCurrentViewport = ((0, fs.l)(this, fj), (0, fs.l)(this, Jj, !1)), this.doNotSerialize = ((0, fs.l)(this, Bj), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Bs.c(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Ys.m(1, 1), this._texelSize = Ys.m.Zero(), this.onActivateObservable = new Gs.c, this.onSizeChangedObservable = new Gs.c, this.onApplyObservable = new Gs.c, this.onBeforeRenderObservable = new Gs.c, this.onAfterRenderObservable = new Gs.c, this.f_ = new Gs.c, Fs();
            let Ss, bs = 1,
              Ws = null;
            if (Xs && !Array.isArray(Xs)) {
              const ss = Xs;
              Xs = ss.uniforms ?? null, rs = ss.samplers ?? null, bs = ss.size ?? 1, qs = ss.camera ?? null, Ns = ss.samplingMode ?? 1, Ks = ss.engine, Ls = ss.reusable, Vs = Array.isArray(ss.defines) ? ss.defines.join("\n") : ss.defines ?? null, is = ss.textureType ?? 0, Os = ss.vertexUrl ?? "postprocess", ps = ss.indexParameters, us = ss.blockCompilation ?? !1, gs = ss.textureFormat ?? 5, es = ss.shaderLanguage ?? 0, Ws = ss.uniformBuffers ?? null, Rs = ss.extraInitializations, Ss = ss.effectWrapper
            } else Es && (bs = "number" === typeof Es ? Es : {
              width: Es.width,
              height: Es.height
            });
            if (this._useExistingThinPostProcess = !!Ss, this._effectWrapper = Ss ?? new ws.d({
                name: ds,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: xs,
                engine: Ks || qs?.x_().IK(),
                uniforms: Xs,
                samplers: rs,
                uniformBuffers: Ws,
                defines: Vs,
                vertexUrl: Os,
                indexParameters: ps,
                blockCompilation: !0,
                shaderLanguage: es,
                extraInitializations: void 0
              }), this.name = ds, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != qs ? (this.Fds = qs, this._scene = qs.x_(), qs.attachPostProcess(this), this._engine = this._scene.IK(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : Ks && (this._engine = Ks, this._engine.postProcesses.push(this)), this._options = bs, this.renderTargetSamplingMode = Ns || 1, this._reusable = Ls || !1, this._textureType = is, this._textureFormat = gs, this._shaderLanguage = es || 0, this._samplers = rs || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = xs, this._vertexUrl = Os, this._parameters = Xs || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Ws || [], this._indexParameters = ps, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const ds = [];
              this._gatherImports(this._engine.isWebGPU && !ss.ForceGLSL, ds), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(us, Vs, Rs, ds)
            }
          }
          _gatherImports() {
            let ss = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ss.push(Promise.all([xs.e(717).then((() => xs(67318)))])) : ss.push(Promise.all([xs.e(706).then((() => xs(67190)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          IK() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(ss) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ss, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Bs.c(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              fs = arguments.length > 3 ? arguments[3] : void 0,
              Bs = arguments.length > 4 ? arguments[4] : void 0,
              Gs = arguments.length > 5 ? arguments[5] : void 0,
              Ys = arguments.length > 6 ? arguments[6] : void 0,
              Xs = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ss, ds, xs, fs, Bs, Gs, Ys, Xs), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ss, ds) {
            let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Bs = 0; Bs < this._textureCache.length; Bs++)
              if (this._textureCache[Bs].texture.width === ss.width && this._textureCache[Bs].texture.height === ss.height && this._textureCache[Bs].postProcessChannel === xs && this._textureCache[Bs].texture._generateDepthBuffer === ds.generateDepthBuffer && this._textureCache[Bs].texture.samples === ds.samples) return this._textureCache[Bs].texture;
            const fs = this._engine.createRenderTargetTexture(ss, ds);
            return this._textureCache.push({
              texture: fs,
              postProcessChannel: xs,
              lastUsedRenderId: -1
            }), fs
          }
          _flushTextureCache() {
            const ss = this._renderId;
            for (let ds = this._textureCache.length - 1; ds >= 0; ds--)
              if (ss - this._textureCache[ds].lastUsedRenderId > 100) {
                let ss = !1;
                for (let xs = 0; xs < this._textures.length; xs++)
                  if (this._textures.data[xs] === this._textureCache[ds].texture) {
                    ss = !0;
                    break
                  } ss || (this._textureCache[ds].texture.dispose(), this._textureCache.splice(ds, 1))
              }
          }
          resize(ss, ds) {
            let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ss, this.height = ds;
            let Gs = null;
            if (xs)
              for (let rs = 0; rs < xs._postProcesses.length; rs++)
                if (null !== xs._postProcesses[rs]) {
                  Gs = xs._postProcesses[rs];
                  break
                } const Ys = {
                width: this.width,
                height: this.height
              },
              Xs = {
                generateMipMaps: fs,
                generateDepthBuffer: Bs || Gs === this,
                generateStencilBuffer: (Bs || Gs === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Ys, Xs, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Ys, Xs, 1)), this._texelSize.Bfs(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ss;
            if (this._shareOutputWithPostProcess) ss = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ss = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let ds;
              ss = this.inputTexture;
              for (let xs = 0; xs < this._textureCache.length; xs++)
                if (this._textureCache[xs].texture === ss) {
                  ds = this._textureCache[xs];
                  break
                } ds && (ds.lastUsedRenderId = this._renderId)
            }
            return ss
          }
          activate(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              xs = arguments.length > 2 ? arguments[2] : void 0;
            const fs = null === ss || void 0 !== ss.cameraRigMode ? ss || this.Fds : null,
              Bs = fs?.x_() ?? ss,
              Gs = Bs.IK(),
              Ys = Gs.getCaps().maxTextureSize,
              Xs = (ds ? ds.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              rs = (ds ? ds.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Es = this._options.width || Xs,
              qs = this._options.height || rs;
            const Ns = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let ws = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ss = Gs.currentViewport;
                ss && (Es *= ss.width, qs *= ss.height)
              }(Ns || this.alwaysForcePOT) && (this._options.width || (Es = Gs.needPOTTextures ? (0, Ks.i)(Es, Ys, this.scaleMode) : Es), this._options.height || (qs = Gs.needPOTTextures ? (0, Ks.i)(qs, Ys, this.scaleMode) : qs)), this.width === Es && this.height === qs && (ws = this._getTarget()) || this.resize(Es, qs, fs, Ns, xs), this._textures.forEach((ss => {
                ss.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ss, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return ws || (ws = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.Bfs(Xs / Es, rs / qs), this._engine.bindFramebuffer(ws, 0, Xs, rs, this.forceFullscreenViewport)) : (this._scaleRatio.Bfs(1, 1), this._engine.bindFramebuffer(ws, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(fs), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Bs.clearColor, Bs._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), ws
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
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.IK().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ss = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ss?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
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
            let ds;
            if (ss = ss || this.Fds, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (ds = this._parentContainer.postProcesses.indexOf(this), ds > -1 && this._parentContainer.postProcesses.splice(ds, 1), this._parentContainer = null), ds = this._engine.postProcesses.indexOf(this), -1 !== ds && this._engine.postProcesses.splice(ds, 1), this.f_.notifyObservers(), ss) {
              if (ss.detachPostProcess(this), ds = ss._postProcesses.indexOf(this), 0 === ds && ss._postProcesses.length > 0) {
                const ss = this.Fds._getFirstPostProcess();
                ss && ss.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ss = Es.b.Serialize(this),
              ds = this.getCamera() || this._scene && this._scene.activeCamera;
            return ss.customType = "BABYLON." + this.getClassName(), ss.cameraId = ds ? ds.id : null, ss.reusable = this._reusable, ss.textureType = this._textureType, ss.fragmentUrl = this._fragmentUrl, ss.parameters = this._parameters, ss.samplers = this._samplers, ss.uniformBuffers = this._uniformBuffers, ss.options = this._options, ss.defines = this._postProcessDefines, ss.textureFormat = this._textureFormat, ss.vertexUrl = this._vertexUrl, ss.indexParameters = this._indexParameters, ss
          }
          clone() {
            const ds = this.serialize();
            ds._engine = this._engine, ds.cameraId = null;
            const xs = ss.Parse(ds, this._scene, "");
            return xs ? (xs.onActivateObservable = this.onActivateObservable.clone(), xs.onSizeChangedObservable = this.onSizeChangedObservable.clone(), xs.onApplyObservable = this.onApplyObservable.clone(), xs.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), xs.onAfterRenderObservable = this.onAfterRenderObservable.clone(), xs._prePassEffectConfiguration = this._prePassEffectConfiguration, xs) : null
          }
          static Parse(ss, ds, xs) {
            const fs = (0, qs.c)(ss.customType);
            if (!fs || !fs._Parse) return null;
            const Bs = ds ? ds.getCameraById(ss.cameraId) : null;
            return fs._Parse(ss, Bs, ds, xs)
          }
          static _Parse(ds, xs, fs, Bs) {
            return Es.b.Parse((() => new ss(ds.name, ds.fragmentUrl, ds.parameters, ds.samplers, ds.options, xs, ds.renderTargetSamplingMode, ds._engine, ds.reusable, ds.defines, ds.textureType, ds.vertexUrl, ds.indexParameters, !1, ds.textureFormat)), ds, fs, Bs)
          }
        }, (() => {
          const xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ds = [(0, rs.I)()], Xs = [(0, rs.I)()], Ns = [(0, rs.I)()], Ls = [(0, rs.I)()], Vs = [(0, rs.I)()], is = [(0, rs.q)()], Os = [(0, rs.I)()], ps = [(0, rs.I)()], us = [(0, rs.I)()], gs = [(0, rs.I)()], es = [(0, rs.I)()], Rs = [(0, rs.I)()], Ss = [(0, rs.I)()], bs = [(0, rs.I)()], Ws = [(0, rs.I)("samples")], cs = [(0, rs.I)()], (0, fs.h)(ss, null, Xs, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name
            },
            metadata: xs
          }, null, Hs), (0, fs.h)(ss, null, us, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaMode" in ss,
              get: ss => ss.alphaMode
            },
            metadata: xs
          }, null, Hs), (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ss => "uniqueId" in ss,
              get: ss => ss.uniqueId,
              set: (ss, ds) => {
                ss.uniqueId = ds
              }
            },
            metadata: xs
          }, vs, Us), (0, fs.h)(null, null, Ns, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ss => "width" in ss,
              get: ss => ss.width,
              set: (ss, ds) => {
                ss.width = ds
              }
            },
            metadata: xs
          }, Ts, ys), (0, fs.h)(null, null, Ls, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ss => "height" in ss,
              get: ss => ss.height,
              set: (ss, ds) => {
                ss.height = ds
              }
            },
            metadata: xs
          }, Zs, Cs), (0, fs.h)(null, null, Vs, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "renderTargetSamplingMode" in ss,
              get: ss => ss.renderTargetSamplingMode,
              set: (ss, ds) => {
                ss.renderTargetSamplingMode = ds
              }
            },
            metadata: xs
          }, As, zs), (0, fs.h)(null, null, is, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "clearColor" in ss,
              get: ss => ss.clearColor,
              set: (ss, ds) => {
                ss.clearColor = ds
              }
            },
            metadata: xs
          }, as, ls), (0, fs.h)(null, null, Os, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoClear" in ss,
              get: ss => ss.autoClear,
              set: (ss, ds) => {
                ss.autoClear = ds
              }
            },
            metadata: xs
          }, os, ms), (0, fs.h)(null, null, ps, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceAutoClearInAlphaMode" in ss,
              get: ss => ss.forceAutoClearInAlphaMode,
              set: (ss, ds) => {
                ss.forceAutoClearInAlphaMode = ds
              }
            },
            metadata: xs
          }, Is, Qs), (0, fs.h)(null, null, gs, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaConstants" in ss,
              get: ss => ss.alphaConstants,
              set: (ss, ds) => {
                ss.alphaConstants = ds
              }
            },
            metadata: xs
          }, ks, Ps), (0, fs.h)(null, null, es, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "enablePixelPerfectMode" in ss,
              get: ss => ss.enablePixelPerfectMode,
              set: (ss, ds) => {
                ss.enablePixelPerfectMode = ds
              }
            },
            metadata: xs
          }, ns, Ms), (0, fs.h)(null, null, Rs, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceFullscreenViewport" in ss,
              get: ss => ss.forceFullscreenViewport,
              set: (ss, ds) => {
                ss.forceFullscreenViewport = ds
              }
            },
            metadata: xs
          }, ts, hs), (0, fs.h)(null, null, Ss, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "scaleMode" in ss,
              get: ss => ss.scaleMode,
              set: (ss, ds) => {
                ss.scaleMode = ds
              }
            },
            metadata: xs
          }, Ds, sj), (0, fs.h)(null, null, bs, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ss => "alwaysForcePOT" in ss,
              get: ss => ss.alwaysForcePOT,
              set: (ss, ds) => {
                ss.alwaysForcePOT = ds
              }
            },
            metadata: xs
          }, jj, dj), (0, fs.h)(null, null, Ws, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ss => "_samples" in ss,
              get: ss => ss._samples,
              set: (ss, ds) => {
                ss._samples = ds
              }
            },
            metadata: xs
          }, xj, fj), (0, fs.h)(null, null, cs, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ss => "adaptScaleToCurrentViewport" in ss,
              get: ss => ss.adaptScaleToCurrentViewport,
              set: (ss, ds) => {
                ss.adaptScaleToCurrentViewport = ds
              }
            },
            metadata: xs
          }, Jj, Bj), xs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xs
          })
        })(), ss
      })(),
      Vs = !1;

    function Fs() {
      Vs || (Vs = !0, Ns.e.prototype.setTextureFromPostProcess = function(ss, ds, xs) {
        let fs = null;
        ds && (ds._forcedOutputTexture ? fs = ds._forcedOutputTexture : ds._textures.data[ds._currentRenderTextureInd] && (fs = ds._textures.data[ds._currentRenderTextureInd])), this._bindTexture(ss, fs?.texture ?? null, xs)
      }, Ns.e.prototype.setTextureFromPostProcessOutput = function(ss, ds, xs) {
        this._bindTexture(ss, ds?._outputTexture?.texture ?? null, xs)
      }, Xs.e.prototype.setTextureFromPostProcess = function(ss, ds) {
        this._engine.setTextureFromPostProcess(this._samplers[ss], ds, ss)
      }, Xs.e.prototype.setTextureFromPostProcessOutput = function(ss, ds) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ss], ds, ss)
      }, (0, qs.e)("BABYLON.PostProcess", Ls))
    }
  },
  56718: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      g: () => Gs
    });
    var fs = xs(56708),
      Bs = xs(40293);
    class Gs extends fs.d {
      _gatherImports(ss, ds) {
        ss ? (this._webGPUReady = !0, ds.push(Promise.all([xs.e(724).then((() => xs(67359)))]))) : ds.push(Promise.all([xs.e(725).then((() => xs(67366)))])), super._gatherImports(ss, ds)
      }
      constructor(ss) {
        let ds = arguments.length > 2 ? arguments[2] : void 0;
        const xs = {
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Bs.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Gs.FragmentUrl,
          ...ds
        };
        xs.engine || (xs.engine = Bs.c.LastCreatedEngine), super(xs)
      }
    }
    Gs.FragmentUrl = "pass";
    class Ys extends fs.d {
      _gatherImports(ss, ds) {
        ss ? (this._webGPUReady = !0, ds.push(Promise.all([xs.e(726).then((() => xs(67375)))]))) : ds.push(Promise.all([xs.e(727).then((() => xs(67379)))])), super._gatherImports(ss, ds)
      }
      constructor(ss) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Bs.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Ys.FragmentUrl,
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
    Ys.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);