export const id = 635;
export const ids = [635];
export const modules = {
  55208: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Ax
    });
    var rx = Ox(39463),
      Kx = Ox(39428),
      hx = Ox(43225),
      cx = Ox(42918),
      Jx = Ox(42651),
      tx = Ox(41066),
      Sx = Ox(42898),
      Dx = Ox(42924),
      ox = Ox(39444),
      ix = Ox(42610),
      Xx = Ox(42867),
      Ix = Ox(42968);
    class jx {
      get renderList() {
        return this._renderList
      }
      set renderList(xx) {
        this._renderList !== xx && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), xx && (this._unObserveRenderList = (0, ox.e)(xx, this._renderListHasChanged)), this._renderList = xx)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(xx) {
        xx !== this._disableImageProcessing && (this._disableImageProcessing = xx, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(xx) {
        this._disableDepthPrePass = xx, this._renderingManager.disableDepthPrePass = xx
      }
      get name() {
        return this._name
      }
      set name(xx) {
        if (this._name !== xx) {
          if (this._name = xx, this._sceneUBOs)
            for (let xx = 0; xx < this._sceneUBOs.length; ++xx) this._sceneUBOs[xx].name = `Scene ubo #${xx} for ${this.name}`;
          if (this._scene)
            for (let xx = 0; xx < this._renderPassIds.length; ++xx) {
              const Hx = this._renderPassIds[xx];
              this._engine._renderPassNames[Hx] = `${this._name}#${xx}`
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
      setMaterialForRendering(xx, Hx) {
        let Ox;
        Ox = Array.isArray(xx) ? xx : [xx];
        for (let rx = 0; rx < Ox.length; ++rx)
          for (let xx = 0; xx < this.options.numPasses; ++xx) {
            let Kx = Ox[rx];
            Ox[rx].HV && (Kx = Ox[rx].mtx), Kx.setMaterialForRenderPass(this._renderPassIds[xx], void 0 !== Hx ? Array.isArray(Hx) ? Hx[xx] : Hx : void 0)
          }
      }
      _freezeActiveMeshes(xx) {
        this._freezeActiveMeshesCancel = (0, ix.e)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, xx)
            for (let xx = 0; xx < this._activeMeshes.length; xx++) this._activeMeshes.data[xx]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((xx, Hx) => {
          this._freezeActiveMeshesCancel = null, Hx ? (tx.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), xx && tx.d.Error(xx)) : (tx.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), xx && (tx.d.Error(xx), xx.stack && tx.d.Error(xx.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let xx = 0; xx < this._activeMeshes.length; xx++) this._activeMeshes.data[xx]._unFreeze();
        this._isFrozen = !1
      }
      constructor(xx, Hx, Ox) {
        this._unObserveRenderList = null, this._renderListHasChanged = (xx, Hx) => {
          const Ox = this._renderList ? this._renderList.length : 0;
          if (0 === Hx && Ox > 0 || 0 === Ox)
            for (const rx of this._scene.meshes) rx._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new rx.c, this.onAfterRenderObservable = new rx.c, this.onBeforeRenderingManagerRenderObservable = new rx.c, this.onAfterRenderingManagerRenderObservable = new rx.c, this.onInitRenderingObservable = new rx.c, this.onFinishRenderingObservable = new rx.c, this.onFastPathRenderObservable = new rx.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Xx.i(256), this._activeBoundingBoxes = new Xx.i(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = xx, this._scene = Hx, this._engine = this._scene.rj(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Ox
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Dx.b(Hx), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const xx of this._scene.lights) xx.getTypeID() === Ix.e.LIGHTTYPEID_CLUSTERED_CONTAINER && xx.isSupported && xx._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let xx = 0; xx < this.options.numPasses; ++xx) this._engine.releaseRenderPassId(this._renderPassIds[xx]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let xx = 0; xx < this.options.numPasses; ++xx) this._renderPassIds[xx] = this._engine.createRenderPassId(`${this.name}#${xx}`)
      }
      _createSceneUBO(xx, Hx) {
        const Ox = this._scene.rj(),
          rx = new Sx.c(Ox, void 0, Hx, xx, void 0, !1);
        return rx.addUniform("viewProjection", 16), Hx && rx.addUniform("viewProjectionR", 16), rx.addUniform("view", 16), rx.addUniform("projection", 16), rx.addUniform("vEyePosition", 4), rx.addUniform("inverseProjection", 16), rx
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const xx = this._engine._currentRenderTarget,
          Hx = !(!xx || !xx.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const xx = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${xx} for ${this.name}`, Hx)), this._sceneUBOIsMultiview.push(Hx)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Hx && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Hx), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Hx);
        const Ox = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Ox.unbindEffect(), Ox
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(xx) {
        this._refreshRate = xx, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(xx, Hx) {
        this.prepareRenderList(), this.initRender(xx, Hx);
        const Ox = this._checkReadiness();
        return this.finishRender(), Ox
      }
      prepareRenderList() {
        const xx = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Hx = 0; Hx < this._waitingRenderList.length; Hx++) {
              const Ox = this._waitingRenderList[Hx],
                rx = xx.getMeshById(Ox);
              rx && this.renderList.push(rx)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const xx = this._scene.meshes;
          for (let Hx = 0; Hx < xx.length; Hx++) {
            const Ox = xx[Hx];
            this.renderListPredicate(Ox) && this.renderList.push(Ox)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(xx, Hx) {
        const Ox = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Ox && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Ox.getViewMatrix(), Ox.getProjectionMatrix(!0)), this._scene._activeCamera = Ox, this._engine.setViewport(Ox.rigParent ? Ox.rigParent.viewport : Ox.viewport, xx, Hx)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const xx = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (xx.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), xx._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== xx.activeCamera && xx.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), xx.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[xx], this.onBeforeRenderObservable.notifyObservers(xx);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(xx);
        else {
          const Hx = this._prepareRenderingManager(xx),
            Ox = this._scene.getOutlineRenderer?.(),
            rx = Ox?.enabled;
          Ox && (Ox.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(xx), this._renderingManager.render(this.customRenderFunction, Hx, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(xx), Ox && (Ox.enabled = rx)
        }
        Hx || this.onAfterRenderObservable.notifyObservers(xx), this._engine.currentRenderPassId = Ox
      }
      _checkReadiness() {
        const xx = this._scene,
          Hx = this._engine.currentRenderPassId;
        let Ox = !0;
        xx.getViewMatrix() || xx.updateTransformMatrix();
        const rx = this.options.numPasses;
        for (let Kx = 0; Kx < rx && Ox; Kx++) {
          const Hx = this.renderList ? this.renderList : xx.frameGraph ? xx.meshes : xx.getActiveMeshes().data,
            hx = this.renderList || xx.frameGraph ? Hx.length : xx.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Kx], this.onBeforeRenderObservable.notifyObservers(Kx);
          let cx = null,
            Jx = hx;
          this.getCustomRenderList && (cx = this.getCustomRenderList(Kx, Hx, hx), cx && (Jx = cx.length)), cx || (cx = Hx), this.options.doNotChangeAspectRatio || xx.updateTransformMatrix(!0);
          for (let xx = 0; xx < Jx && Ox; ++xx) {
            const Hx = cx[xx];
            if (!Hx.isEnabled() || Hx.isBlocked || !Hx.isVisible || !Hx.YG) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Hx, this.refreshRate, !0)) {
                Ox = !1;
                continue
              }
            } else if (!Hx.isReady(!0)) {
              Ox = !1;
              continue
            }
            let rx = Hx._edgesRenderer,
              Kx = Hx.hasThinInstances;
            if (Hx.HV) {
              const xx = Hx.mtx;
              xx.edgesShareWithInstances && xx._edgesRenderer?.isEnabled && (rx = xx._edgesRenderer, Kx = !0)
            } else Hx.Qtx && Hx.edgesShareWithInstances && (Kx = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && rx?.isEnabled && (rx.isReady(Kx) || (Ox = !1))
          }
          if (this.renderParticles && xx.particlesEnabled) {
            const Hx = this.particleSystemList || xx.QG;
            for (const xx of Hx) xx.isReady() || (Ox = !1)
          }
          if (this.renderSprites && xx.spritesEnabled) {
            const Hx = this.spriteManagerList || xx.spriteManagers;
            if (Hx)
              for (const rx of Hx) xx.activeCamera && 0 === (rx.layerMask & xx.activeCamera.layerMask) || rx.isReady && !rx.isReady() && (Ox = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Kx), rx > 1 && (xx.incrementRenderId(), xx.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Hx, Ox
      }
      _prepareRenderingManager() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = this._scene;
        let rx, Kx, hx = null;
        const cx = this.renderList ? this.renderList : Ox.frameGraph ? Ox.meshes : Ox.getActiveMeshes().data,
          Jx = this.renderList || Ox.frameGraph ? cx.length : Ox.getActiveMeshes().length;
        if (this.getCustomRenderList && (hx = this.getCustomRenderList(xx, cx, Jx)), hx) rx = hx.length, Kx = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Hx && !this._engine.isWebGPU) return cx;
          this._defaultRenderListPrepared = !0, hx = cx, rx = Jx, Kx = !this.renderList || this.forceLayerMaskCheck
        }
        const tx = Ox.activeCamera,
          Sx = this.cameraForLOD ?? tx,
          Dx = Ox.getBoundingBoxRenderer?.();
        if (Ox._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Dx) {
            Dx.reset();
            for (let xx = 0; xx < this._activeBoundingBoxes.length; xx++) {
              const Hx = this._activeBoundingBoxes.data[xx];
              Dx.renderList.push(Hx)
            }
          }
          return hx
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Dx && Dx.reset(), this.renderMeshes) {
          const xx = Ox.getRenderId(),
            Hx = Ox.getFrameId();
          for (let cx = 0; cx < rx; cx++) {
            const rx = hx[cx];
            if (rx && !rx.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(rx, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!rx.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let hx, cx;
              if (Sx) {
                const xx = rx._internalAbstractMeshDataInfo._currentLOD.get(Sx);
                xx && xx[1] === Hx ? hx = xx[0] : (hx = Ox.customLODSelector ? Ox.customLODSelector(rx, Sx) : rx.getLOD(Sx), xx ? (xx[0] = hx, xx[1] = Hx) : rx._internalAbstractMeshDataInfo._currentLOD.set(Sx, [hx, Hx]))
              } else hx = rx;
              if (!hx) continue;
              if (hx !== rx && 0 !== hx.billboardMode && hx.computeWorldMatrix(), hx._preActivateForIntermediateRendering(xx), cx = !(!Kx || !tx) && 0 === (rx.layerMask & tx.layerMask), rx.isEnabled() && rx.isVisible && rx.YG && !cx) {
                if (this._activeMeshes.push(rx), hx._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, hx !== rx && hx._activate(xx, !0), this.enableBoundingBoxRendering && Dx && Dx._preActiveMesh(rx), rx._activate(xx, !0) && rx.YG.length) {
                  rx.HV ? rx._internalAbstractMeshDataInfo._actAsRegularMesh && (hx = rx) : hx._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, hx._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Ox._prepareSkeleton(hx);
                  for (let xx = 0; xx < hx.YG.length; xx++) {
                    const Hx = hx.YG[xx];
                    this.enableBoundingBoxRendering && Dx && Dx._evaluateSubMesh(rx, Hx), this._renderingManager.dispatch(Hx, hx)
                  }
                }
                rx._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Dx && Hx)
          for (let ox = 0; ox < Dx.renderList.length; ox++) {
            const xx = Dx.renderList.data[ox];
            this._activeBoundingBoxes.push(xx)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const xx = this.particleSystemList || Ox.QG;
          for (let Hx = 0; Hx < xx.length; Hx++) {
            const Ox = xx[Hx],
              rx = Ox.emitter;
            Ox.isStarted() && rx && (!rx.position || rx.isEnabled()) && this._renderingManager.dispatchParticles(Ox)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return hx
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(xx, Hx, Ox, rx)
      }
      setRenderingAutoClearDepthStencil(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(xx, Hx, Ox, rx), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const xx = new jx(this.name, this._scene, this.options);
        return this.renderList && (xx.renderList = this.renderList.slice(0)), xx
      }
      dispose() {
        const xx = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Hx = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Ox = 0; Ox < Hx; Ox++) {
          const Hx = xx[Ox];
          Hx && void 0 !== Hx.getMaterialForRenderPass(this.renderPassId) && Hx.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Ox of this._sceneUBOs) Ox.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === jx.REFRESHRATE_RENDER_ONCE && (this.refreshRate = jx.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    jx.REFRESHRATE_RENDER_ONCE = 0, jx.REFRESHRATE_RENDER_ONEVERYFRAME = 1, jx.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Nx = Ox(42595);
    class Ax extends hx.c {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(xx) {
        this._objectRenderer.renderListPredicate = xx
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(xx) {
        this._objectRenderer.renderList = xx
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(xx) {
        this._objectRenderer.particleSystemList = xx
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(xx) {
        this._objectRenderer.getCustomRenderList = xx
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(xx) {
        this._objectRenderer.renderParticles = xx
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(xx) {
        this._objectRenderer.renderSprites = xx
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(xx) {
        this._objectRenderer.enableBoundingBoxRendering = xx
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(xx) {
        this._objectRenderer.enableOutlineRendering = xx
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(xx) {
        this._objectRenderer.forceLayerMaskCheck = xx
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(xx) {
        this._objectRenderer.activeCamera = xx
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(xx) {
        this._objectRenderer.cameraForLOD = xx
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(xx) {
        this._objectRenderer.disableImageProcessing = xx
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(xx) {
        this._objectRenderer.customIsReadyFunction = xx
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(xx) {
        this._objectRenderer.customRenderFunction = xx
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(xx) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(xx)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(xx) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(xx)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(xx) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(xx)
      }
      set onClear(xx) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(xx)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(xx) {
        this._objectRenderer._waitingRenderList = xx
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
      setMaterialForRendering(xx, Hx) {
        this._objectRenderer.setMaterialForRendering(xx, Hx)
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
      set boundingBoxSize(xx) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(xx)) return;
        this._boundingBoxSize = xx;
        const Hx = this.qL();
        Hx && Hx.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(xx, Hx, Ox) {
        let cx, Jx, Sx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Dx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ox = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          ix = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Xx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : hx.c.TRILINEAR_SAMPLINGMODE,
          Ix = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Nx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Ax = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          fx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Tx = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          ax = arguments.length > 13 ? arguments[13] : void 0,
          Px = arguments.length > 14 ? arguments[14] : void 0,
          zx = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Wx = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Yx = !0,
          Fx = !1;
        if ("object" === typeof Sx) {
          const xx = Sx;
          Sx = !!xx.generateMipMaps, Dx = xx.doNotChangeAspectRatio ?? !0, ox = xx.type ?? 0, ix = !!xx.isCube, Xx = xx.samplingMode ?? hx.c.TRILINEAR_SAMPLINGMODE, Ix = xx.generateDepthBuffer ?? !0, Nx = !!xx.generateStencilBuffer, Ax = !!xx.isMulti, fx = xx.format ?? 5, Tx = !!xx.delayAllocation, ax = xx.samples, Px = xx.creationFlags, zx = !!xx.noColorAttachment, Wx = !!xx.useSRGBBuffer, cx = xx.colorAttachment, Yx = xx.gammaSpace ?? Yx, Jx = xx.existingObjectRenderer, Fx = !!xx.enableClusteredLights
        }
        if (super(null, Ox, !Sx, void 0, Xx, void 0, void 0, void 0, void 0, fx), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new rx.c, this.onAfterUnbindObservable = new rx.c, this.onClearObservable = new rx.c, this.onResizeObservable = new rx.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Kx.n.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Ox = this.qL())) return;
        const ux = this.qL().rj();
        this._gammaSpace = Yx, this._coordinatesMode = hx.c.PROJECTION_MODE, this.name = xx, this.isRenderTarget = !0, this._initialSizeParameter = Hx, this._dontDisposeObjectRenderer = !!Jx, this._processSizeParameter(Hx), this._objectRenderer = Jx ?? new jx(xx, Ox, {
          numPasses: ix ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Dx,
          enableClusteredLights: Fx
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const xx = this._scene;
          if (!this._disableEngineStages)
            for (const Hx of xx._beforeRenderTargetClearStage) Hx.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ux) : this.skipInitialClear || ux.clear(this.clearColor ?? xx.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || xx.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Hx of xx._beforeRenderTargetDrawStage) Hx.action(this, this._currentFaceIndex, this._currentLayer);
          ux._debugPushGroup && ux._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (ux._debugPopGroup && ux._debugPopGroup(), !this._disableEngineStages)
            for (const Hx of this._scene._afterRenderTargetDrawStage) Hx.action(this, this._currentFaceIndex, this._currentLayer);
          const xx = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Hx of this._scene._afterRenderTargetPostProcessStage) Hx.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = xx), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), ux) : tx.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ux) : this.skipInitialClear || ux.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = ux.onResizeObservable.add((() => {})), this._generateMipMaps = !!Sx, this._doNotChangeAspectRatio = Dx, Ax || (this._renderTargetOptions = {
          generateMipMaps: Sx,
          type: ox,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Ix,
          generateStencilBuffer: Nx,
          samples: ax,
          creationFlags: Px,
          noColorAttachment: zx,
          useSRGBBuffer: Wx,
          colorAttachment: cx,
          label: this.name
        }, this.samplingMode === hx.c.NEAREST_SAMPLINGMODE && (this.wrapU = hx.c.CLAMP_ADDRESSMODE, this.wrapV = hx.c.CLAMP_ADDRESSMODE), Tx || (ix ? (this._renderTarget = Ox.rj().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = hx.c.INVCUBIC_MODE, this._textureMatrix = Kx.b.Identity()) : this._renderTarget = Ox.rj().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== ax && (this.samples = ax)))
      }
      createDepthStencilTexture() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          hx = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(xx, Hx, Ox, rx, Kx, hx)
      }
      _processSizeParameter(xx) {
        if (xx.ratio) {
          this._sizeRatio = xx.ratio;
          const Hx = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Hx.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Hx.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = xx
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(xx) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(xx))
      }
      addPostProcess(xx) {
        if (!this._postProcessManager) {
          const xx = this.qL();
          if (!xx) return;
          this._postProcessManager = new cx.c(xx), this._postProcesses = new Array
        }
        this._postProcesses.push(xx), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (xx)
            for (const xx of this._postProcesses) xx.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(xx) {
        if (!this._postProcesses) return;
        const Hx = this._postProcesses.indexOf(xx); - 1 !== Hx && (this._postProcesses.splice(Hx, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(xx) {
        this._objectRenderer.refreshRate = xx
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
        const xx = this._size.layers;
        if (xx) return xx;
        const Hx = this._size.depth;
        return Hx || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(xx) {
        const Hx = Math.max(1, this.getRenderSize() * xx);
        this.resize(Hx)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(xx) {
        const Hx = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Ox = this.qL();
        Ox && (this._processSizeParameter(xx), this._renderTarget = Hx ? Ox.rj().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Ox.rj().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(xx, Hx)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Ox(55215))).then((xx => this._dumpTools = xx))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const xx = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), xx
      }
      _render() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = this.qL();
        if (!Ox) return;
        void 0 !== this.useCameraPostProcesses && (xx = this.useCameraPostProcesses);
        const rx = Ox.rj();
        if (rx._debugPushGroup && rx._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Kx = 0; Kx < 6; Kx++) this._renderToTarget(Kx, xx, Hx), Ox.incrementRenderId(), Ox.resetCachedMaterial();
          else this._renderToTarget(0, xx, Hx);
        else
          for (let Kx = 0; Kx < this.getRenderLayers(); Kx++) this._renderToTarget(0, xx, Hx, Kx), Ox.incrementRenderId(), Ox.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), rx._debugPopGroup && rx._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(xx, Hx) {
        const Ox = xx * Hx,
          rx = (0, Jx.l)(Ox + 16384 / (128 + Ox));
        return Math.min((0, Jx.d)(xx), rx)
      }
      _bindFrameBuffer() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ox = this.qL();
        if (!Ox) return;
        const rx = Ox.rj();
        this._renderTarget && rx.bindFramebuffer(this._renderTarget, this.isCube ? xx : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Hx)
      }
      _unbindFrameBuffer(xx, Hx) {
        this._renderTarget && xx.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Hx)
        }))
      }
      _prepareFrame(xx, Hx, Ox, rx) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Hx, Ox) : rx && xx.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Hx, Ox)
      }
      _renderToTarget(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Kx = this.qL();
        if (!Kx) return;
        const hx = Kx.rj();
        this._currentFaceIndex = xx, this._currentLayer = rx, this._currentUseCameraPostProcess = Hx, this._currentDumpForDebug = Ox, this._prepareFrame(Kx, xx, rx, Hx), this._objectRenderer.render(xx + rx, !0), this._unbindFrameBuffer(hx, xx), this._texture && this.isCube && 5 === xx && hx.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(xx, Hx, Ox, rx)
      }
      setRenderingAutoClearDepthStencil(xx, Hx) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(xx, Hx)
      }
      clone() {
        const xx = this.getSize(),
          Hx = new Ax(this.name, xx, this.qL(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Hx.hasAlpha = this.hasAlpha, Hx.level = this.level, Hx.coordinatesMode = this.coordinatesMode, this.renderList && (Hx.renderList = this.renderList.slice(0)), Hx
      }
      serialize() {
        if (!this.name) return null;
        const xx = super.serialize();
        if (xx.renderTargetSize = this.getRenderSize(), xx.renderList = [], this.renderList)
          for (let Hx = 0; Hx < this.renderList.length; Hx++) xx.renderList.push(this.renderList[Hx].id);
        return xx
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.qL().rj().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const xx = this.qL();
        if (!xx) return;
        let Hx = xx.customRenderTargets.indexOf(this);
        Hx >= 0 && xx.customRenderTargets.splice(Hx, 1);
        for (const Ox of xx.cameras) Hx = Ox.customRenderTargets.indexOf(this), Hx >= 0 && Ox.customRenderTargets.splice(Hx, 1);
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
    Ax.REFRESHRATE_RENDER_ONCE = jx.REFRESHRATE_RENDER_ONCE, Ax.REFRESHRATE_RENDER_ONEVERYFRAME = jx.REFRESHRATE_RENDER_ONEVERYFRAME, Ax.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = jx.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Ax.prototype, "noPrePassRenderer") || Object.defineProperty(Ax.prototype, "noPrePassRenderer", (0, Nx.f)("RenderTargetTexture", "noPrePassRenderer"))
  },
  55188: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx,
      g: () => Dx
    });
    var rx = Ox(42912),
      Kx = Ox(40448),
      hx = Ox(39463),
      cx = Ox(42565),
      Jx = Ox(43078);
    const tx = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Sx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tx;
        this._fullscreenViewport = new Kx.d(0, 0, 1, 1);
        const Ox = Hx.positions ?? tx.positions,
          hx = Hx.indices ?? tx.indices;
        this.engine = xx, this._vertexBuffers = {
          [rx.k.PositionKind]: new rx.k(xx, Ox, rx.k.PositionKind, !1, !1, 2)
        }, this._indexBuffer = xx.createIndexBuffer(hx), this._indexBufferLength = hx.length, this._onContextRestoredObserver = xx.Oj.add((() => {
          this._indexBuffer = xx.createIndexBuffer(hx);
          for (const xx in this._vertexBuffers) {
            this._vertexBuffers[xx]._rebuild()
          }
        }))
      }
      setViewport() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(xx)
      }
      bindBuffers(xx) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, xx)
      }
      applyEffectWrapper(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Hx, this.engine.stencilState.stencilTest = Ox, this.engine.enableEffect(xx.drawWrapper), this.bindBuffers(xx.effect), xx.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(xx) {
        return void 0 !== xx.renderTarget
      }
      render(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!xx.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Ox = null === Hx ? null : this._isRenderTargetTexture(Hx) ? Hx.renderTarget : Hx;
        Ox && this.engine.bindFramebuffer(Ox), this.applyEffectWrapper(xx), this.draw(), Ox && this.engine.unBindFramebuffer(Ox), this.restoreStates()
      }
      dispose() {
        const xx = this._vertexBuffers[rx.k.PositionKind];
        xx && (xx.dispose(), delete this._vertexBuffers[rx.k.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.Oj.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Dx {
      static RegisterShaderCodeProcessing(xx, Hx) {
        Hx ? Dx._CustomShaderCodeProcessing[xx ?? ""] = Hx : delete Dx._CustomShaderCodeProcessing[xx ?? ""]
      }
      static _GetShaderCodeProcessing(xx) {
        return Dx._CustomShaderCodeProcessing[xx] ?? Dx._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(xx) {
        this.options.name = xx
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
      set effect(xx) {
        this._drawWrapper.effect = xx
      }
      constructor(xx) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new hx.c(void 0, !0), this.onApplyObservable = new hx.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...xx,
          name: xx.name || "effectWrapper",
          engine: xx.engine,
          uniforms: xx.uniforms || xx.uniformNames || [],
          uniformNames: void 0,
          samplers: xx.samplers || xx.samplerNames || [],
          samplerNames: void 0,
          attributeNames: xx.attributeNames || ["position"],
          uniformBuffers: xx.uniformBuffers || [],
          defines: xx.defines || "",
          useShaderStore: xx.useShaderStore || !1,
          vertexUrl: xx.vertexUrl || xx.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: xx.fragmentShader || "pass",
          indexParameters: xx.indexParameters,
          blockCompilation: xx.blockCompilation || !1,
          shaderLanguage: xx.shaderLanguage || 0,
          onCompiled: xx.onCompiled || void 0,
          extraInitializations: xx.extraInitializations || void 0,
          extraInitializationsAsync: xx.extraInitializationsAsync || void 0,
          useAsPostProcess: xx.useAsPostProcess ?? !1,
          allowEmptySourceTexture: xx.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), xx.vertexUrl || xx.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.Oj.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Jx.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Hx = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Hx, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          rx = arguments.length > 2 ? arguments[2] : void 0,
          Kx = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Kx && this._importPromises.push(...Kx);
        const hx = this.options.engine.isWebGPU && !Dx.ForceGLSL;
        this._gatherImports(hx, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(hx && this._webGPUReady ? Ox.e(687).then((() => Ox(65616))) : Ox.e(677).then((() => Ox(65476)))), void 0 !== rx && rx(hx, this._importPromises), hx && this._webGPUReady && (this.options.shaderLanguage = 1), xx || this.updateEffect(Hx)
      }
      updateEffect() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rx = arguments.length > 3 ? arguments[3] : void 0,
          Kx = arguments.length > 4 ? arguments[4] : void 0,
          hx = arguments.length > 5 ? arguments[5] : void 0,
          Jx = arguments.length > 6 ? arguments[6] : void 0,
          tx = arguments.length > 7 ? arguments[7] : void 0;
        const Sx = Dx._GetShaderCodeProcessing(this.name);
        if (Sx?.defineCustomBindings) {
          const rx = Hx?.slice() ?? [];
          rx.push(...this.options.uniforms);
          const Kx = Ox?.slice() ?? [];
          Kx.push(...this.options.samplers), xx = Sx.defineCustomBindings(this.name, xx, rx, Kx), Hx = rx, Ox = Kx
        }
        this.options.defines = xx || "";
        const ox = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let ix;
        ix = this.options.extraInitializationsAsync ? async () => {
          await (ox?.()), await this.options.extraInitializationsAsync()
        }: ox, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Jx ?? this._shaderPath.vertex,
          fragment: tx ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Hx || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Ox || this.options.samplers,
          defines: null !== xx ? xx : "",
          fallbacks: null,
          onCompiled: Kx ?? this.options.onCompiled,
          onError: hx ?? null,
          indexParameters: rx || this.options.indexParameters,
          processCodeAfterIncludes: Sx?.processCodeAfterIncludes ? (xx, Hx) => Sx.processCodeAfterIncludes(this.name, xx, Hx) : null,
          processFinalCode: Sx?.processFinalCode ? (xx, Hx) => Sx.processFinalCode(this.name, xx, Hx) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: ix
        }, this.options.engine) : this._drawWrapper.effect = new cx.e(this._shaderPath, this.options.attributeNames, Hx || this.options.uniforms, Ox || this.options.samplerNames, this.options.engine, xx, void 0, Kx || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, ix), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !xx && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Dx._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.rj().Oj.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Dx.ForceGLSL = !1, Dx._CustomShaderCodeProcessing = {}
  },
  55215: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      Dispose: () => fx,
      DumpData: () => Ax,
      DumpDataAsync: () => Nx,
      DumpFramebuffer: () => jx,
      DumpTools: () => Tx,
      EncodeImageAsync: () => Ix,
      RegisterDumpTools: () => Px
    });
    var rx = Ox(42735),
      Kx = Ox(55188),
      hx = Ox(42853),
      cx = Ox(39472),
      Jx = Ox(39456),
      tx = Ox(41066),
      Sx = Ox(42804),
      Dx = Ox(42738);
    let ox = null;
    async function ix() {
      return ox || (ox = async function() {
        const xx = Jx.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        xx instanceof OffscreenCanvas && tx.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Hx
        } = await Promise.resolve().then((() => Ox(42556)));
        if (!Hx.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const rx = new Hx(xx, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Jx.c.Instances.pop(), Jx.c.OnEnginesDisposedObservable.add((xx => {
          rx && xx !== rx && !rx.pM && 0 === Jx.c.Instances.length && fx()
        })), rx.getCaps().parallelShaderCompile = void 0;
        const hx = new Kx.c(rx),
          {
            passPixelShader: cx
          } = await Ox.e(695).then((() => Ox(65668))),
          Sx = new Kx.g({
            engine: rx,
            name: cx.name,
            fragmentShader: cx.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: xx,
          dumpEngine: {
            engine: rx,
            renderer: hx,
            wrapper: Sx
          }
        }
      }()), await ox
    }
    let Xx = (() => {
      var xx;
      let Hx, Ox = [];
      return xx = class {
        static async EncodeImageAsync(xx, Hx, Ox, rx, Kx, cx) {
          const Jx = await ix(),
            tx = Jx.dumpEngine;
          tx.engine.setSize(Hx, Ox, !0);
          const Sx = tx.engine.createRawTexture(xx, Hx, Ox, 5, !1, !Kx, 1);
          return tx.renderer.setViewport(), tx.renderer.applyEffectWrapper(tx.wrapper), tx.wrapper.effect._bindTexture("textureSampler", Sx), tx.renderer.draw(), Sx.dispose(), await new Promise(((xx, Hx) => {
            hx.h.ToBlob(Jx.canvas, (Ox => {
              Ox ? xx(Ox) : Hx(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), rx, cx)
          }))
        }
      }, (() => {
        const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [Dx.i], (0, rx.h)(xx, null, Hx, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: xx => "EncodeImageAsync" in xx,
            get: xx => xx.EncodeImageAsync
          },
          metadata: Kx
        }, null, Ox), Kx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kx
        }), (0, rx.k)(xx, Ox)
      })(), xx
    })();
    const Ix = Xx.EncodeImageAsync;
    async function jx(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        hx = arguments.length > 5 ? arguments[5] : void 0,
        cx = arguments.length > 6 ? arguments[6] : void 0;
      const Jx = await Ox.readPixels(0, 0, xx, Hx);
      Ax(xx, Hx, new Uint8Array(Jx.buffer), rx, Kx, hx, !0, void 0, cx)
    }
    async function Nx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Kx = arguments.length > 4 ? arguments[4] : void 0,
        Jx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Dx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        ox = arguments.length > 7 ? arguments[7] : void 0;
      if (Ox instanceof Float32Array) {
        const xx = new Uint8Array(Ox.length);
        let Hx = Ox.length;
        for (; Hx--;) {
          const rx = Ox[Hx];
          xx[Hx] = Math.round(255 * (0, cx.Clamp)(rx))
        }
        Ox = xx
      }
      const ix = await Xx.EncodeImageAsync(Ox, xx, Hx, rx, Jx, ox);
      void 0 !== Kx && hx.h.DownloadBlob(ix, Kx), ix.type !== rx && tx.d.Warn(`DumpData: The requested mimeType '${rx}' is not supported. The result has mimeType '${ix.type}' instead.`);
      const Ix = await ix.arrayBuffer();
      return Dx ? Ix : `data:${rx};base64,${(0,Sx.i)(Ix)}`
    }

    function Ax(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Kx || rx || (Kx = ""), Nx(xx, Hx, Ox, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Kx, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((xx => {
        rx && rx(xx)
      }))
    }

    function fx() {
      ox && (ox?.then((xx => {
        xx.canvas instanceof HTMLCanvasElement && xx.canvas.remove(), xx.dumpEngine && (xx.dumpEngine.engine.dispose(), xx.dumpEngine.renderer.dispose(), xx.dumpEngine.wrapper.dispose())
      })), ox = null)
    }
    const Tx = {
      DumpData: Ax,
      DumpDataAsync: Nx,
      DumpFramebuffer: jx,
      Dispose: fx
    };
    let ax = !1;

    function Px() {
      if (ax) return;
      ax = !0;
      hx.h.DumpData = Ax, hx.h.DumpDataAsync = Nx, hx.h.DumpFramebuffer = jx
    }
  },
  55201: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Xx,
      h: () => Ix,
      j: () => jx
    });
    var rx = Ox(43225),
      Kx = Ox(55208),
      hx = Ox(42735),
      cx = Ox(55181),
      Jx = Ox(42758),
      tx = Ox(55213),
      Sx = Ox(42738);
    class Dx extends cx.c {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(xx, Hx) {
        let Ox = arguments.length > 4 ? arguments[4] : void 0;
        const rx = {
          size: "number" === typeof Hx ? Hx : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: Ox,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...Hx
        };
        super(xx, tx.h.FragmentUrl, {
          effectWrapper: "number" !== typeof Hx && Hx.effectWrapper ? void 0 : new tx.h(xx, Ox, rx),
          ...rx
        })
      }
      static _Parse(xx, Hx, Ox, rx) {
        return Jx.c.Parse((() => new Dx(xx.name, xx.options, Hx, xx.renderTargetSamplingMode, xx._engine, xx.reusable)), xx, Ox, rx)
      }
    }(() => {
      var xx;
      let Hx, Ox = cx.c,
        rx = [];
      xx = class extends Ox {
        get face() {
          return this._effectWrapper.face
        }
        set face(xx) {
          this._effectWrapper.face = xx
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(xx, Hx) {
          let Ox = arguments.length > 4 ? arguments[4] : void 0;
          const Kx = {
            size: "number" === typeof Hx ? Hx : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Ox,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Hx
          };
          super(xx, tx.h.FragmentUrl, {
            effectWrapper: "number" !== typeof Hx && Hx.effectWrapper ? void 0 : new tx.e(xx, Ox, Kx),
            ...Kx
          }), (0, hx.k)(this, rx)
        }
        static _Parse(Hx, Ox, rx, Kx) {
          return Jx.c.Parse((() => new xx(Hx.name, Hx.options, Ox, Hx.renderTargetSamplingMode, Hx._engine, Hx.reusable)), Hx, rx, Kx)
        }
      }, (() => {
        const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ox[Symbol.metadata] ?? null) : void 0;
        Hx = [(0, Sx.L)()], (0, hx.h)(xx, null, Hx, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: xx => "face" in xx,
            get: xx => xx.face
          },
          metadata: Kx
        }, null, rx), Kx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kx
        })
      })()
    })();
    var ox = Ox(39472),
      ix = Ox(42819);

    function Xx(xx, Hx, Ox, rx, Kx, hx, Jx, tx) {
      const Sx = Hx.rj();
      return Hx.isReady = !1, Kx = Kx ?? Hx.samplingMode, rx = rx ?? Hx.type, hx = hx ?? Hx.format, Jx = Jx ?? Hx.width, tx = tx ?? Hx.height, -1 === rx && (rx = 0), new Promise((Dx => {
        const ox = new cx.c("postprocess", xx, null, null, 1, null, Kx, Sx, !1, void 0, rx, void 0, null, !1, hx);
        ox.externalTextureSamplerBinding = !0;
        const ix = Sx.createRenderTargetTexture({
          width: Jx,
          height: tx
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: Kx,
          type: rx,
          format: hx
        });
        ox.onEffectCreatedObservable.addOnce((xx => {
          xx.executeWhenCompiled((() => {
            ox.onApply = xx => {
              xx._bindTexture("textureSampler", Hx), xx.setFloat2("scale", 1, 1)
            }, Ox.postProcessManager.directRender([ox], ix, !0), Sx.restoreDefaultFramebuffer(), Sx._releaseTexture(Hx), ox && ox.dispose(), ix._swapAndDie(Hx), Hx.type = rx, Hx.format = 5, Hx.isReady = !0, Dx(Hx)
          }))
        }))
      }))
    }
    async function Ix(xx, Hx, hx) {
      let Jx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        tx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Sx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Dx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(xx) {
        if (xx.isReady()) return;
        if (xx.loadingError) throw new Error(xx.errorObject?.message || `Texture ${xx.name} errored while loading.`);
        const Hx = xx.onLoadObservable;
        if (Hx) return await new Promise((xx => Hx.addOnce((() => xx()))));
        const Ox = xx._texture?.onLoadedObservable;
        if (Ox) return await new Promise((xx => Ox.addOnce((() => xx()))));
        throw new Error(`Cannot determine readiness of texture ${xx.name}.`)
      }(xx);
      const ix = xx.getInternalTexture(),
        Xx = xx.is3D || !!ix?.is3D,
        {
          width: Ix,
          height: jx
        } = xx.getSize(),
        Nx = Hx ?? Ix,
        Ax = hx ?? jx;
      if (Sx || Xx || function(xx) {
          switch (xx) {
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
        }(xx.textureFormat) || Nx !== Ix || Ax !== jx) {
        if (xx.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${Sx?"RTT":"compression"} is not supported.`);
        return await async function(xx, Hx, hx, Jx, tx) {
          let Sx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Dx = xx.qL(),
            ox = Dx.rj(),
            ix = xx.getInternalTexture(),
            Xx = xx.is3D || !!ix?.is3D;
          let Ix;
          if (ox.isWebGPU ? Xx ? await Ox.e(691).then((() => Ox(65643))) : xx.isCube ? await Ox.e(692).then((() => Ox(65652))) : await Ox.e(693).then((() => Ox(65655))) : Xx ? await Ox.e(688).then((() => Ox(65628))) : xx.isCube ? await Ox.e(689).then((() => Ox(65632))) : await Ox.e(690).then((() => Ox(65634))), Xx) Ix = new cx.c("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: rx.c.NEAREST_NEAREST_MIPNEAREST,
            engine: ox,
            shaderLanguage: ox.isWebGPU ? 1 : 0
          });
          else if (xx.isCube) {
            const xx = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            Ix = new cx.c("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: rx.c.NEAREST_NEAREST_MIPNEAREST,
              engine: ox,
              defines: xx[Jx],
              shaderLanguage: ox.isWebGPU ? 1 : 0
            })
          } else Ix = new cx.c("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: rx.c.NEAREST_NEAREST_MIPNEAREST,
            engine: ox,
            shaderLanguage: ox.isWebGPU ? 1 : 0
          });
          await new Promise((xx => {
            Ix.onEffectCreatedObservable.addOnce((Hx => {
              Hx.executeWhenCompiled((() => {
                xx(0)
              }))
            }))
          }));
          const jx = new Kx.b("temp", {
            width: Hx,
            height: hx
          }, Dx, !1);
          Ix.onApply = function(Hx) {
            Hx.setTexture("textureSampler", xx), Hx.setFloat("lod", tx), Hx.setInt("gamma", xx.gammaSpace ? 1 : 0), Xx && Hx.setFloat("slice", Sx)
          };
          try {
            if (jx.renderTarget && ix) {
              const Ox = ix.samplingMode;
              0 !== tx ? xx.updateSamplingMode(rx.c.NEAREST_NEAREST_MIPNEAREST) : xx.updateSamplingMode(rx.c.NEAREST_NEAREST), Dx.postProcessManager.directRender([Ix], jx.renderTarget, !0), xx.updateSamplingMode(Ox);
              const Kx = await ox.readPixels(0, 0, Hx, hx),
                cx = new Uint8Array(Kx.buffer, Kx.byteOffset, Kx.byteLength);
              return ox.unBindFramebuffer(jx.renderTarget), cx
            }
            throw Error("Render to texture failed.")
          } finally {
            jx.dispose(), Ix.dispose()
          }
        }(xx, Nx, Ax, Jx, tx, Dx)
      }
      let fx = await xx.readPixels(Jx, tx);
      if (!fx) throw new Error(`Failed to read pixels from texture ${xx.name}.`);
      if (fx instanceof Float32Array) {
        const xx = new Uint8Array(fx.length);
        let Hx = fx.length;
        for (; Hx--;) {
          const Ox = fx[Hx];
          xx[Hx] = Math.round(255 * (0, ox.Clamp)(Ox))
        }
        fx = xx
      }
      const Tx = Nx * Ax,
        ax = 4 * Tx;
      if (fx.length !== ax) {
        const xx = 0 === Tx ? 0 : fx.length / Tx;
        if (1 === xx || 2 === xx || 3 === xx) {
          const Hx = new Uint8Array(ax);
          for (let Ox = 0, rx = 0, Kx = 0; Ox < Tx; Ox++, Kx += 4) {
            const Ox = fx[rx++];
            if (1 === xx) {
              Hx[Kx] = Ox, Hx[Kx + 1] = Ox, Hx[Kx + 2] = Ox, Hx[Kx + 3] = 255;
              continue
            }
            const hx = fx[rx++];
            2 !== xx ? (Hx[Kx] = Ox, Hx[Kx + 1] = hx, Hx[Kx + 2] = fx[rx++], Hx[Kx + 3] = 255) : (Hx[Kx] = Ox, Hx[Kx + 1] = hx, Hx[Kx + 2] = 0, Hx[Kx + 3] = 255)
          }
          return Hx
        }
      }
      return fx
    }
    const jx = {
      CreateResizedCopy: function(xx, Hx, Ox) {
        let hx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const cx = xx.qL(),
          Jx = cx.rj(),
          tx = new Kx.b("resized" + xx.name, {
            width: Hx,
            height: Ox
          }, cx, !xx.noMipmap, !0, xx._texture.type, !1, xx.samplingMode, !1);
        tx.wrapU = xx.wrapU, tx.wrapV = xx.wrapV, tx.uOffset = xx.uOffset, tx.vOffset = xx.vOffset, tx.uScale = xx.uScale, tx.vScale = xx.vScale, tx.uAng = xx.uAng, tx.vAng = xx.vAng, tx.wAng = xx.wAng, tx.coordinatesIndex = xx.coordinatesIndex, tx.level = xx.level, tx.anisotropicFilteringLevel = xx.anisotropicFilteringLevel, tx._texture.isReady = !1, xx.wrapU = rx.c.CLAMP_ADDRESSMODE, xx.wrapV = rx.c.CLAMP_ADDRESSMODE;
        const Sx = new Dx("pass", 1, null, hx ? rx.c.BILINEAR_SAMPLINGMODE : rx.c.NEAREST_SAMPLINGMODE, Jx, !1, 0);
        return Sx.externalTextureSamplerBinding = !0, Sx.onEffectCreatedObservable.addOnce((Hx => {
          Hx.executeWhenCompiled((() => {
            Sx.onApply = function(Hx) {
              Hx.setTexture("textureSampler", xx)
            };
            const Hx = tx.renderTarget;
            Hx && (cx.postProcessManager.directRender([Sx], Hx), Jx.unBindFramebuffer(Hx), tx.disposeFramebufferObjects(), Sx.dispose(), tx.getInternalTexture().isReady = !0)
          }))
        })), tx
      },
      ApplyPostProcess: Xx,
      ToHalfFloat: ix.l,
      FromHalfFloat: ix.e,
      GetTextureDataAsync: Ix
    }
  },
  55181: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Ix
    });
    var rx = Ox(42735),
      Kx = Ox(42867),
      hx = Ox(39463),
      cx = Ox(39428),
      Jx = Ox(42565),
      tx = Ox(42738),
      Sx = Ox(42758),
      Dx = Ox(39478),
      ox = Ox(42617),
      ix = Ox(42651),
      Xx = Ox(55188);
    let Ix = (() => {
        var xx;
        let Hx, Jx, ox, Ix, jx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx = [],
          bx = [],
          Mx = [],
          Qx = [],
          mx = [],
          sx = [],
          nx = [],
          lx = [],
          ex = [],
          px = [],
          Ex = [],
          Rx = [],
          Ux = [],
          qx = [],
          Lx = [],
          Vx = [],
          wx = [],
          Bx = [],
          Zx = [],
          gx = [],
          Cx = [],
          kx = [],
          yx = [],
          vx = [],
          xH = [],
          HH = [],
          OH = [],
          rH = [],
          KH = [];
        return xx = class {
          static get ForceGLSL() {
            return Xx.g.ForceGLSL
          }
          static set ForceGLSL(xx) {
            Xx.g.ForceGLSL = xx
          }
          static RegisterShaderCodeProcessing(xx, Hx) {
            Xx.g.RegisterShaderCodeProcessing(xx, Hx)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(xx) {
            this._effectWrapper.name = xx
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(xx) {
            this._effectWrapper.alphaMode = xx
          }
          get samples() {
            return this._samples
          }
          set samples(xx) {
            this._samples = Math.min(xx, this._engine.getCaps().maxMSAASamples), this._textures.forEach((xx => {
              xx.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(xx) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), xx && (this._onActivateObserver = this.onActivateObservable.add(xx))
          }
          set onSizeChanged(xx) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(xx)
          }
          set onApply(xx) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(xx)
          }
          set onBeforeRender(xx) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(xx)
          }
          set onAfterRender(xx) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(xx)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(xx) {
            this._forcedOutputTexture = xx
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.Dxx
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.BHx(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Hx, Ox, Jx, tx, Sx, Dx) {
            let ox = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              ix = arguments.length > 7 ? arguments[7] : void 0,
              Ix = arguments.length > 8 ? arguments[8] : void 0,
              jx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Ax = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              fx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Tx = arguments.length > 12 ? arguments[12] : void 0,
              ax = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Px = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              zx = arguments.length > 15 ? arguments[15] : void 0,
              Wx = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, rx.k)(this, Gx), null), this.uniqueId = (0, rx.k)(this, bx, void 0), this.width = ((0, rx.k)(this, Mx), (0, rx.k)(this, Qx, -1)), this.height = ((0, rx.k)(this, mx), (0, rx.k)(this, sx, -1)), this.nodeMaterialSource = ((0, rx.k)(this, nx), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, rx.k)(this, lx, void 0), this.clearColor = ((0, rx.k)(this, ex), (0, rx.k)(this, px, void 0)), this.autoClear = ((0, rx.k)(this, Ex), (0, rx.k)(this, Rx, !0)), this.forceAutoClearInAlphaMode = ((0, rx.k)(this, Ux), (0, rx.k)(this, qx, !1)), this.alphaConstants = ((0, rx.k)(this, Lx), (0, rx.k)(this, Vx, void 0)), this.animations = ((0, rx.k)(this, wx), []), this.enablePixelPerfectMode = (0, rx.k)(this, Bx, !1), this.forceFullscreenViewport = ((0, rx.k)(this, Zx), (0, rx.k)(this, gx, !0)), this.inspectableCustomProperties = (0, rx.k)(this, Cx), this.scaleMode = (0, rx.k)(this, kx, 1), this.alwaysForcePOT = ((0, rx.k)(this, yx), (0, rx.k)(this, vx, !1)), this._samples = ((0, rx.k)(this, xH), (0, rx.k)(this, HH, 1)), this.adaptScaleToCurrentViewport = ((0, rx.k)(this, OH), (0, rx.k)(this, rH, !1)), this.doNotSerialize = ((0, rx.k)(this, KH), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Kx.i(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new cx.m(1, 1), this._texelSize = cx.m.Zero(), this.onActivateObservable = new hx.c, this.onSizeChangedObservable = new hx.c, this.onApplyObservable = new hx.c, this.onBeforeRenderObservable = new hx.c, this.onAfterRenderObservable = new hx.c, this.gL = new hx.c, Nx();
            let Yx, Fx = 1,
              ux = null;
            if (Jx && !Array.isArray(Jx)) {
              const xx = Jx;
              Jx = xx.uniforms ?? null, tx = xx.samplers ?? null, Fx = xx.size ?? 1, Dx = xx.camera ?? null, ox = xx.samplingMode ?? 1, ix = xx.engine, Ix = xx.reusable, jx = Array.isArray(xx.defines) ? xx.defines.join("\n") : xx.defines ?? null, Ax = xx.textureType ?? 0, fx = xx.vertexUrl ?? "postprocess", Tx = xx.indexParameters, ax = xx.blockCompilation ?? !1, Px = xx.textureFormat ?? 5, zx = xx.shaderLanguage ?? 0, ux = xx.uniformBuffers ?? null, Wx = xx.extraInitializations, Yx = xx.effectWrapper
            } else Sx && (Fx = "number" === typeof Sx ? Sx : {
              width: Sx.width,
              height: Sx.height
            });
            if (this._useExistingThinPostProcess = !!Yx, this._effectWrapper = Yx ?? new Xx.g({
                name: Hx,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Ox,
                engine: ix || Dx?.qL().rj(),
                uniforms: Jx,
                samplers: tx,
                uniformBuffers: ux,
                defines: jx,
                vertexUrl: fx,
                indexParameters: Tx,
                blockCompilation: !0,
                shaderLanguage: zx,
                extraInitializations: void 0
              }), this.name = Hx, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Dx ? (this.Dxx = Dx, this._scene = Dx.qL(), Dx.attachPostProcess(this), this._engine = this._scene.rj(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : ix && (this._engine = ix, this._engine.postProcesses.push(this)), this._options = Fx, this.renderTargetSamplingMode = ox || 1, this._reusable = Ix || !1, this._textureType = Ax, this._textureFormat = Px, this._shaderLanguage = zx || 0, this._samplers = tx || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Ox, this._vertexUrl = fx, this._parameters = Jx || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = ux || [], this._indexParameters = Tx, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Hx = [];
              this._gatherImports(this._engine.isWebGPU && !xx.ForceGLSL, Hx), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(ax, jx, Wx, Hx)
            }
          }
          _gatherImports() {
            let xx = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? xx.push(Promise.all([Ox.e(687).then((() => Ox(65616)))])) : xx.push(Promise.all([Ox.e(677).then((() => Ox(65476)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          rj() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(xx) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = xx, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Kx.i(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              rx = arguments.length > 3 ? arguments[3] : void 0,
              Kx = arguments.length > 4 ? arguments[4] : void 0,
              hx = arguments.length > 5 ? arguments[5] : void 0,
              cx = arguments.length > 6 ? arguments[6] : void 0,
              Jx = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(xx, Hx, Ox, rx, Kx, hx, cx, Jx), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(xx, Hx) {
            let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Kx = 0; Kx < this._textureCache.length; Kx++)
              if (this._textureCache[Kx].texture.width === xx.width && this._textureCache[Kx].texture.height === xx.height && this._textureCache[Kx].postProcessChannel === Ox && this._textureCache[Kx].texture._generateDepthBuffer === Hx.generateDepthBuffer && this._textureCache[Kx].texture.samples === Hx.samples) return this._textureCache[Kx].texture;
            const rx = this._engine.createRenderTargetTexture(xx, Hx);
            return this._textureCache.push({
              texture: rx,
              postProcessChannel: Ox,
              lastUsedRenderId: -1
            }), rx
          }
          _flushTextureCache() {
            const xx = this._renderId;
            for (let Hx = this._textureCache.length - 1; Hx >= 0; Hx--)
              if (xx - this._textureCache[Hx].lastUsedRenderId > 100) {
                let xx = !1;
                for (let Ox = 0; Ox < this._textures.length; Ox++)
                  if (this._textures.data[Ox] === this._textureCache[Hx].texture) {
                    xx = !0;
                    break
                  } xx || (this._textureCache[Hx].texture.dispose(), this._textureCache.splice(Hx, 1))
              }
          }
          resize(xx, Hx) {
            let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = xx, this.height = Hx;
            let hx = null;
            if (Ox)
              for (let tx = 0; tx < Ox._postProcesses.length; tx++)
                if (null !== Ox._postProcesses[tx]) {
                  hx = Ox._postProcesses[tx];
                  break
                } const cx = {
                width: this.width,
                height: this.height
              },
              Jx = {
                generateMipMaps: rx,
                generateDepthBuffer: Kx || hx === this,
                generateStencilBuffer: (Kx || hx === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(cx, Jx, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(cx, Jx, 1)), this._texelSize.BHx(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let xx;
            if (this._shareOutputWithPostProcess) xx = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) xx = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Hx;
              xx = this.inputTexture;
              for (let Ox = 0; Ox < this._textureCache.length; Ox++)
                if (this._textureCache[Ox].texture === xx) {
                  Hx = this._textureCache[Ox];
                  break
                } Hx && (Hx.lastUsedRenderId = this._renderId)
            }
            return xx
          }
          activate(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Ox = arguments.length > 2 ? arguments[2] : void 0;
            const rx = null === xx || void 0 !== xx.cameraRigMode ? xx || this.Dxx : null,
              Kx = rx?.qL() ?? xx,
              hx = Kx.rj(),
              cx = hx.getCaps().maxTextureSize,
              Jx = (Hx ? Hx.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              tx = (Hx ? Hx.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Sx = this._options.width || Jx,
              Dx = this._options.height || tx;
            const ox = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Xx = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const xx = hx.currentViewport;
                xx && (Sx *= xx.width, Dx *= xx.height)
              }(ox || this.alwaysForcePOT) && (this._options.width || (Sx = hx.needPOTTextures ? (0, ix.e)(Sx, cx, this.scaleMode) : Sx), this._options.height || (Dx = hx.needPOTTextures ? (0, ix.e)(Dx, cx, this.scaleMode) : Dx)), this.width === Sx && this.height === Dx && (Xx = this._getTarget()) || this.resize(Sx, Dx, rx, ox, Ox), this._textures.forEach((xx => {
                xx.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(xx, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Xx || (Xx = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.BHx(Jx / Sx, tx / Dx), this._engine.bindFramebuffer(Xx, 0, Jx, tx, this.forceFullscreenViewport)) : (this._scaleRatio.BHx(1, 1), this._engine.bindFramebuffer(Xx, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(rx), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Kx.clearColor, Kx._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Xx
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
            let xx;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.rj().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), xx = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", xx?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let xx = this._textureCache.length - 1; xx >= 0; xx--) this._textureCache[xx].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(xx) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = xx.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(xx) {
            let Hx;
            if (xx = xx || this.Dxx, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Hx = this._parentContainer.postProcesses.indexOf(this), Hx > -1 && this._parentContainer.postProcesses.splice(Hx, 1), this._parentContainer = null), Hx = this._engine.postProcesses.indexOf(this), -1 !== Hx && this._engine.postProcesses.splice(Hx, 1), this.gL.notifyObservers(), xx) {
              if (xx.detachPostProcess(this), Hx = xx._postProcesses.indexOf(this), 0 === Hx && xx._postProcesses.length > 0) {
                const xx = this.Dxx._getFirstPostProcess();
                xx && xx.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const xx = Sx.c.Serialize(this),
              Hx = this.getCamera() || this._scene && this._scene.activeCamera;
            return xx.customType = "BABYLON." + this.getClassName(), xx.cameraId = Hx ? Hx.id : null, xx.reusable = this._reusable, xx.textureType = this._textureType, xx.fragmentUrl = this._fragmentUrl, xx.parameters = this._parameters, xx.samplers = this._samplers, xx.uniformBuffers = this._uniformBuffers, xx.options = this._options, xx.defines = this._postProcessDefines, xx.textureFormat = this._textureFormat, xx.vertexUrl = this._vertexUrl, xx.indexParameters = this._indexParameters, xx
          }
          clone() {
            const Hx = this.serialize();
            Hx._engine = this._engine, Hx.cameraId = null;
            const Ox = xx.Parse(Hx, this._scene, "");
            return Ox ? (Ox.onActivateObservable = this.onActivateObservable.clone(), Ox.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Ox.onApplyObservable = this.onApplyObservable.clone(), Ox.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Ox.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Ox._prePassEffectConfiguration = this._prePassEffectConfiguration, Ox) : null
          }
          static Parse(xx, Hx, Ox) {
            const rx = (0, Dx.d)(xx.customType);
            if (!rx || !rx._Parse) return null;
            const Kx = Hx ? Hx.getCameraById(xx.cameraId) : null;
            return rx._Parse(xx, Kx, Hx, Ox)
          }
          static _Parse(Hx, Ox, rx, Kx) {
            return Sx.c.Parse((() => new xx(Hx.name, Hx.fragmentUrl, Hx.parameters, Hx.samplers, Hx.options, Ox, Hx.renderTargetSamplingMode, Hx._engine, Hx.reusable, Hx.defines, Hx.textureType, Hx.vertexUrl, Hx.indexParameters, !1, Hx.textureFormat)), Hx, rx, Kx)
          }
        }, (() => {
          const Ox = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Hx = [(0, tx.L)()], Jx = [(0, tx.L)()], ox = [(0, tx.L)()], Ix = [(0, tx.L)()], jx = [(0, tx.L)()], Ax = [(0, tx.t)()], fx = [(0, tx.L)()], Tx = [(0, tx.L)()], ax = [(0, tx.L)()], Px = [(0, tx.L)()], zx = [(0, tx.L)()], Wx = [(0, tx.L)()], Yx = [(0, tx.L)()], Fx = [(0, tx.L)()], ux = [(0, tx.L)("samples")], dx = [(0, tx.L)()], (0, rx.h)(xx, null, Jx, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: xx => "name" in xx,
              get: xx => xx.name
            },
            metadata: Ox
          }, null, Gx), (0, rx.h)(xx, null, ax, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "alphaMode" in xx,
              get: xx => xx.alphaMode
            },
            metadata: Ox
          }, null, Gx), (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: xx => "uniqueId" in xx,
              get: xx => xx.uniqueId,
              set: (xx, Hx) => {
                xx.uniqueId = Hx
              }
            },
            metadata: Ox
          }, bx, Mx), (0, rx.h)(null, null, ox, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: xx => "width" in xx,
              get: xx => xx.width,
              set: (xx, Hx) => {
                xx.width = Hx
              }
            },
            metadata: Ox
          }, Qx, mx), (0, rx.h)(null, null, Ix, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: xx => "height" in xx,
              get: xx => xx.height,
              set: (xx, Hx) => {
                xx.height = Hx
              }
            },
            metadata: Ox
          }, sx, nx), (0, rx.h)(null, null, jx, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "renderTargetSamplingMode" in xx,
              get: xx => xx.renderTargetSamplingMode,
              set: (xx, Hx) => {
                xx.renderTargetSamplingMode = Hx
              }
            },
            metadata: Ox
          }, lx, ex), (0, rx.h)(null, null, Ax, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "clearColor" in xx,
              get: xx => xx.clearColor,
              set: (xx, Hx) => {
                xx.clearColor = Hx
              }
            },
            metadata: Ox
          }, px, Ex), (0, rx.h)(null, null, fx, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: xx => "autoClear" in xx,
              get: xx => xx.autoClear,
              set: (xx, Hx) => {
                xx.autoClear = Hx
              }
            },
            metadata: Ox
          }, Rx, Ux), (0, rx.h)(null, null, Tx, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "forceAutoClearInAlphaMode" in xx,
              get: xx => xx.forceAutoClearInAlphaMode,
              set: (xx, Hx) => {
                xx.forceAutoClearInAlphaMode = Hx
              }
            },
            metadata: Ox
          }, qx, Lx), (0, rx.h)(null, null, Px, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: xx => "alphaConstants" in xx,
              get: xx => xx.alphaConstants,
              set: (xx, Hx) => {
                xx.alphaConstants = Hx
              }
            },
            metadata: Ox
          }, Vx, wx), (0, rx.h)(null, null, zx, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "enablePixelPerfectMode" in xx,
              get: xx => xx.enablePixelPerfectMode,
              set: (xx, Hx) => {
                xx.enablePixelPerfectMode = Hx
              }
            },
            metadata: Ox
          }, Bx, Zx), (0, rx.h)(null, null, Wx, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: xx => "forceFullscreenViewport" in xx,
              get: xx => xx.forceFullscreenViewport,
              set: (xx, Hx) => {
                xx.forceFullscreenViewport = Hx
              }
            },
            metadata: Ox
          }, gx, Cx), (0, rx.h)(null, null, Yx, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "scaleMode" in xx,
              get: xx => xx.scaleMode,
              set: (xx, Hx) => {
                xx.scaleMode = Hx
              }
            },
            metadata: Ox
          }, kx, yx), (0, rx.h)(null, null, Fx, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: xx => "alwaysForcePOT" in xx,
              get: xx => xx.alwaysForcePOT,
              set: (xx, Hx) => {
                xx.alwaysForcePOT = Hx
              }
            },
            metadata: Ox
          }, vx, xH), (0, rx.h)(null, null, ux, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: xx => "_samples" in xx,
              get: xx => xx._samples,
              set: (xx, Hx) => {
                xx._samples = Hx
              }
            },
            metadata: Ox
          }, HH, OH), (0, rx.h)(null, null, dx, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: xx => "adaptScaleToCurrentViewport" in xx,
              get: xx => xx.adaptScaleToCurrentViewport,
              set: (xx, Hx) => {
                xx.adaptScaleToCurrentViewport = Hx
              }
            },
            metadata: Ox
          }, rH, KH), Ox && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ox
          })
        })(), xx
      })(),
      jx = !1;

    function Nx() {
      jx || (jx = !0, ox.d.prototype.setTextureFromPostProcess = function(xx, Hx, Ox) {
        let rx = null;
        Hx && (Hx._forcedOutputTexture ? rx = Hx._forcedOutputTexture : Hx._textures.data[Hx._currentRenderTextureInd] && (rx = Hx._textures.data[Hx._currentRenderTextureInd])), this._bindTexture(xx, rx?.texture ?? null, Ox)
      }, ox.d.prototype.setTextureFromPostProcessOutput = function(xx, Hx, Ox) {
        this._bindTexture(xx, Hx?._outputTexture?.texture ?? null, Ox)
      }, Jx.e.prototype.setTextureFromPostProcess = function(xx, Hx) {
        this._engine.setTextureFromPostProcess(this._samplers[xx], Hx, xx)
      }, Jx.e.prototype.setTextureFromPostProcessOutput = function(xx, Hx) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[xx], Hx, xx)
      }, (0, Dx.f)("BABYLON.PostProcess", Ix))
    }
  },
  55213: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx,
      h: () => hx
    });
    var rx = Ox(55188),
      Kx = Ox(39456);
    class hx extends rx.g {
      _gatherImports(xx, Hx) {
        xx ? (this._webGPUReady = !0, Hx.push(Promise.all([Ox.e(694).then((() => Ox(65662)))]))) : Hx.push(Promise.all([Ox.e(695).then((() => Ox(65668)))])), super._gatherImports(xx, Hx)
      }
      constructor(xx) {
        let Hx = arguments.length > 2 ? arguments[2] : void 0;
        const Ox = {
          name: xx,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Kx.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: hx.FragmentUrl,
          ...Hx
        };
        Ox.engine || (Ox.engine = Kx.c.LastCreatedEngine), super(Ox)
      }
    }
    hx.FragmentUrl = "pass";
    class cx extends rx.g {
      _gatherImports(xx, Hx) {
        xx ? (this._webGPUReady = !0, Hx.push(Promise.all([Ox.e(696).then((() => Ox(65674)))]))) : Hx.push(Promise.all([Ox.e(697).then((() => Ox(65680)))])), super._gatherImports(xx, Hx)
      }
      constructor(xx) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: xx,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Kx.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: cx.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(xx) {
        if (!(xx < 0 || xx > 5)) switch (this._face = xx, this._face) {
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
    cx.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);