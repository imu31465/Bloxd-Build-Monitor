export const id = 671;
export const ids = [671];
export const modules = {
  57253: (xx, px, gx) => {
    gx.d(px, {
      d: () => cx
    });
    var Zx = gx(40693),
      Px = gx(40666),
      Ux = gx(44572),
      bx = gx(44261),
      Fx = gx(44051),
      fx = gx(42401),
      zx = gx(44252),
      kx = gx(44271),
      sx = gx(40677),
      ax = gx(44018),
      wx = gx(44223),
      Nx = gx(44308);
    class lx {
      get renderList() {
        return this._renderList
      }
      set renderList(xx) {
        this._renderList !== xx && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), xx && (this._unObserveRenderList = (0, sx.g)(xx, this._renderListHasChanged)), this._renderList = xx)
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
              const px = this._renderPassIds[xx];
              this._engine._renderPassNames[px] = `${this._name}#${xx}`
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
      setMaterialForRendering(xx, px) {
        let gx;
        gx = Array.isArray(xx) ? xx : [xx];
        for (let Zx = 0; Zx < gx.length; ++Zx)
          for (let xx = 0; xx < this.options.numPasses; ++xx) {
            let Px = gx[Zx];
            gx[Zx].wG && (Px = gx[Zx].Mzx), Px.setMaterialForRenderPass(this._renderPassIds[xx], void 0 !== px ? Array.isArray(px) ? px[xx] : px : void 0)
          }
      }
      _freezeActiveMeshes(xx) {
        this._freezeActiveMeshesCancel = (0, ax.c)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, xx)
            for (let xx = 0; xx < this._activeMeshes.length; xx++) this._activeMeshes.data[xx]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((xx, px) => {
          this._freezeActiveMeshesCancel = null, px ? (fx.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), xx && fx.c.Error(xx)) : (fx.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), xx && (fx.c.Error(xx), xx.stack && fx.c.Error(xx.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let xx = 0; xx < this._activeMeshes.length; xx++) this._activeMeshes.data[xx]._unFreeze();
        this._isFrozen = !1
      }
      constructor(xx, px, gx) {
        this._unObserveRenderList = null, this._renderListHasChanged = (xx, px) => {
          const gx = this._renderList ? this._renderList.length : 0;
          if (0 === px && gx > 0 || 0 === gx)
            for (const Zx of this._scene.meshes) Zx._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new Zx.d, this.onAfterRenderObservable = new Zx.d, this.onBeforeRenderingManagerRenderObservable = new Zx.d, this.onAfterRenderingManagerRenderObservable = new Zx.d, this.onInitRenderingObservable = new Zx.d, this.onFinishRenderingObservable = new Zx.d, this.onFastPathRenderObservable = new Zx.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new wx.i(256), this._activeBoundingBoxes = new wx.i(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = xx, this._scene = px, this._engine = this._scene.uN(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...gx
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new kx.d(px), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const xx of this._scene.lights) xx.getTypeID() === Nx.b.LIGHTTYPEID_CLUSTERED_CONTAINER && xx.isSupported && xx._updateBatches(this.activeCamera).render()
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
      _createSceneUBO(xx, px) {
        const gx = this._scene.uN(),
          Zx = new zx.b(gx, void 0, px, xx, void 0, !1);
        return Zx.addUniform("viewProjection", 16), px && Zx.addUniform("viewProjectionR", 16), Zx.addUniform("view", 16), Zx.addUniform("projection", 16), Zx.addUniform("vEyePosition", 4), Zx.addUniform("inverseProjection", 16), Zx
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const xx = this._engine._currentRenderTarget,
          px = !(!xx || !xx.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const xx = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${xx} for ${this.name}`, px)), this._sceneUBOIsMultiview.push(px)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== px && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, px), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = px);
        const gx = this._sceneUBOs[this._currentSceneUBOIndex++];
        return gx.unbindEffect(), gx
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
      isReadyForRendering(xx, px) {
        this.prepareRenderList(), this.initRender(xx, px);
        const gx = this._checkReadiness();
        return this.finishRender(), gx
      }
      prepareRenderList() {
        const xx = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let px = 0; px < this._waitingRenderList.length; px++) {
              const gx = this._waitingRenderList[px],
                Zx = xx.getMeshById(gx);
              Zx && this.renderList.push(Zx)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const xx = this._scene.meshes;
          for (let px = 0; px < xx.length; px++) {
            const gx = xx[px];
            this.renderListPredicate(gx) && this.renderList.push(gx)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(xx, px) {
        const gx = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), gx && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(gx.getViewMatrix(), gx.getProjectionMatrix(!0)), this._scene._activeCamera = gx, this._engine.setViewport(gx.rigParent ? gx.rigParent.viewport : gx.viewport, xx, px)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const xx = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (xx.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), xx._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== xx.activeCamera && xx.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), xx.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[xx], this.onBeforeRenderObservable.notifyObservers(xx);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(xx);
        else {
          const px = this._prepareRenderingManager(xx),
            gx = this._scene.getOutlineRenderer?.(),
            Zx = gx?.enabled;
          gx && (gx.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(xx), this._renderingManager.render(this.customRenderFunction, px, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(xx), gx && (gx.enabled = Zx)
        }
        px || this.onAfterRenderObservable.notifyObservers(xx), this._engine.currentRenderPassId = gx
      }
      _checkReadiness() {
        const xx = this._scene,
          px = this._engine.currentRenderPassId;
        let gx = !0;
        xx.getViewMatrix() || xx.updateTransformMatrix();
        const Zx = this.options.numPasses;
        for (let Px = 0; Px < Zx && gx; Px++) {
          const px = this.renderList ? this.renderList : xx.frameGraph ? xx.meshes : xx.getActiveMeshes().data,
            Ux = this.renderList || xx.frameGraph ? px.length : xx.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Px], this.onBeforeRenderObservable.notifyObservers(Px);
          let bx = null,
            Fx = Ux;
          this.getCustomRenderList && (bx = this.getCustomRenderList(Px, px, Ux), bx && (Fx = bx.length)), bx || (bx = px), this.options.doNotChangeAspectRatio || xx.updateTransformMatrix(!0);
          for (let xx = 0; xx < Fx && gx; ++xx) {
            const px = bx[xx];
            if (!px.isEnabled() || px.isBlocked || !px.isVisible || !px.iH) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(px, this.refreshRate, !0)) {
                gx = !1;
                continue
              }
            } else if (!px.isReady(!0)) {
              gx = !1;
              continue
            }
            let Zx = px._edgesRenderer,
              Px = px.hasThinInstances;
            if (px.wG) {
              const xx = px.Mzx;
              xx.edgesShareWithInstances && xx._edgesRenderer?.isEnabled && (Zx = xx._edgesRenderer, Px = !0)
            } else px.Vzx && px.edgesShareWithInstances && (Px = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && Zx?.isEnabled && (Zx.isReady(Px) || (gx = !1))
          }
          if (this.renderParticles && xx.particlesEnabled) {
            const px = this.particleSystemList || xx.jH;
            for (const xx of px) xx.isReady() || (gx = !1)
          }
          if (this.renderSprites && xx.spritesEnabled) {
            const px = this.spriteManagerList || xx.spriteManagers;
            if (px)
              for (const Zx of px) xx.activeCamera && 0 === (Zx.layerMask & xx.activeCamera.layerMask) || Zx.isReady && !Zx.isReady() && (gx = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Px), Zx > 1 && (xx.incrementRenderId(), xx.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = px, gx
      }
      _prepareRenderingManager() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = this._scene;
        let Zx, Px, Ux = null;
        const bx = this.renderList ? this.renderList : gx.frameGraph ? gx.meshes : gx.getActiveMeshes().data,
          Fx = this.renderList || gx.frameGraph ? bx.length : gx.getActiveMeshes().length;
        if (this.getCustomRenderList && (Ux = this.getCustomRenderList(xx, bx, Fx)), Ux) Zx = Ux.length, Px = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !px && !this._engine.isWebGPU) return bx;
          this._defaultRenderListPrepared = !0, Ux = bx, Zx = Fx, Px = !this.renderList || this.forceLayerMaskCheck
        }
        const fx = gx.activeCamera,
          zx = this.cameraForLOD ?? fx,
          kx = gx.getBoundingBoxRenderer?.();
        if (gx._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && kx) {
            kx.reset();
            for (let xx = 0; xx < this._activeBoundingBoxes.length; xx++) {
              const px = this._activeBoundingBoxes.data[xx];
              kx.renderList.push(px)
            }
          }
          return Ux
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), kx && kx.reset(), this.renderMeshes) {
          const xx = gx.getRenderId(),
            px = gx.getFrameId();
          for (let bx = 0; bx < Zx; bx++) {
            const Zx = Ux[bx];
            if (Zx && !Zx.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(Zx, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!Zx.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Ux, bx;
              if (zx) {
                const xx = Zx._internalAbstractMeshDataInfo._currentLOD.get(zx);
                xx && xx[1] === px ? Ux = xx[0] : (Ux = gx.customLODSelector ? gx.customLODSelector(Zx, zx) : Zx.getLOD(zx), xx ? (xx[0] = Ux, xx[1] = px) : Zx._internalAbstractMeshDataInfo._currentLOD.set(zx, [Ux, px]))
              } else Ux = Zx;
              if (!Ux) continue;
              if (Ux !== Zx && 0 !== Ux.billboardMode && Ux.computeWorldMatrix(), Ux._preActivateForIntermediateRendering(xx), bx = !(!Px || !fx) && 0 === (Zx.layerMask & fx.layerMask), Zx.isEnabled() && Zx.isVisible && Zx.iH && !bx) {
                if (this._activeMeshes.push(Zx), Ux._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Ux !== Zx && Ux._activate(xx, !0), this.enableBoundingBoxRendering && kx && kx._preActiveMesh(Zx), Zx._activate(xx, !0) && Zx.iH.length) {
                  Zx.wG ? Zx._internalAbstractMeshDataInfo._actAsRegularMesh && (Ux = Zx) : Ux._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Ux._internalAbstractMeshDataInfo._isActiveIntermediate = !0, gx._prepareSkeleton(Ux);
                  for (let xx = 0; xx < Ux.iH.length; xx++) {
                    const px = Ux.iH[xx];
                    this.enableBoundingBoxRendering && kx && kx._evaluateSubMesh(Zx, px), this._renderingManager.dispatch(px, Ux)
                  }
                }
                Zx._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && kx && px)
          for (let sx = 0; sx < kx.renderList.length; sx++) {
            const xx = kx.renderList.data[sx];
            this._activeBoundingBoxes.push(xx)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const xx = this.particleSystemList || gx.jH;
          for (let px = 0; px < xx.length; px++) {
            const gx = xx[px],
              Zx = gx.emitter;
            gx.isStarted() && Zx && (!Zx.position || Zx.isEnabled()) && this._renderingManager.dispatchParticles(gx)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Ux
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(xx, px, gx, Zx)
      }
      setRenderingAutoClearDepthStencil(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(xx, px, gx, Zx), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const xx = new lx(this.name, this._scene, this.options);
        return this.renderList && (xx.renderList = this.renderList.slice(0)), xx
      }
      dispose() {
        const xx = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          px = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let gx = 0; gx < px; gx++) {
          const px = xx[gx];
          px && void 0 !== px.getMaterialForRenderPass(this.renderPassId) && px.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const gx of this._sceneUBOs) gx.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === lx.REFRESHRATE_RENDER_ONCE && (this.refreshRate = lx.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    lx.REFRESHRATE_RENDER_ONCE = 0, lx.REFRESHRATE_RENDER_ONEVERYFRAME = 1, lx.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Ix = gx(44002);
    class cx extends Ux.e {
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
      setMaterialForRendering(xx, px) {
        this._objectRenderer.setMaterialForRendering(xx, px)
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
        const px = this.pG();
        px && px.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(xx, px, gx) {
        let bx, Fx, zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          kx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          sx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          ax = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          wx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Ux.e.TRILINEAR_SAMPLINGMODE,
          Nx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Ix = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          cx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          vx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          dx = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          Yx = arguments.length > 13 ? arguments[13] : void 0,
          qx = arguments.length > 14 ? arguments[14] : void 0,
          hx = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          nx = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          ox = !0,
          Lx = !1;
        if ("object" === typeof zx) {
          const xx = zx;
          zx = !!xx.generateMipMaps, kx = xx.doNotChangeAspectRatio ?? !0, sx = xx.type ?? 0, ax = !!xx.isCube, wx = xx.samplingMode ?? Ux.e.TRILINEAR_SAMPLINGMODE, Nx = xx.generateDepthBuffer ?? !0, Ix = !!xx.generateStencilBuffer, cx = !!xx.isMulti, vx = xx.format ?? 5, dx = !!xx.delayAllocation, Yx = xx.samples, qx = xx.creationFlags, hx = !!xx.noColorAttachment, nx = !!xx.useSRGBBuffer, bx = xx.colorAttachment, ox = xx.gammaSpace ?? ox, Fx = xx.existingObjectRenderer, Lx = !!xx.enableClusteredLights
        }
        if (super(null, gx, !zx, void 0, wx, void 0, void 0, void 0, void 0, vx), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new Zx.d, this.onAfterUnbindObservable = new Zx.d, this.onClearObservable = new Zx.d, this.onResizeObservable = new Zx.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Px.o.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(gx = this.pG())) return;
        const Tx = this.pG().uN();
        this._gammaSpace = ox, this._coordinatesMode = Ux.e.PROJECTION_MODE, this.name = xx, this.isRenderTarget = !0, this._initialSizeParameter = px, this._dontDisposeObjectRenderer = !!Fx, this._processSizeParameter(px), this._objectRenderer = Fx ?? new lx(xx, gx, {
          numPasses: ax ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: kx,
          enableClusteredLights: Lx
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const xx = this._scene;
          if (!this._disableEngineStages)
            for (const px of xx._beforeRenderTargetClearStage) px.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Tx) : this.skipInitialClear || Tx.clear(this.clearColor ?? xx.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || xx.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const px of xx._beforeRenderTargetDrawStage) px.action(this, this._currentFaceIndex, this._currentLayer);
          Tx._debugPushGroup && Tx._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Tx._debugPopGroup && Tx._debugPopGroup(), !this._disableEngineStages)
            for (const px of this._scene._afterRenderTargetDrawStage) px.action(this, this._currentFaceIndex, this._currentLayer);
          const xx = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const px of this._scene._afterRenderTargetPostProcessStage) px.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = xx), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Tx) : fx.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Tx) : this.skipInitialClear || Tx.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Tx.onResizeObservable.add((() => {})), this._generateMipMaps = !!zx, this._doNotChangeAspectRatio = kx, cx || (this._renderTargetOptions = {
          generateMipMaps: zx,
          type: sx,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Nx,
          generateStencilBuffer: Ix,
          samples: Yx,
          creationFlags: qx,
          noColorAttachment: hx,
          useSRGBBuffer: nx,
          colorAttachment: bx,
          label: this.name
        }, this.samplingMode === Ux.e.NEAREST_SAMPLINGMODE && (this.wrapU = Ux.e.CLAMP_ADDRESSMODE, this.wrapV = Ux.e.CLAMP_ADDRESSMODE), dx || (ax ? (this._renderTarget = gx.uN().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Ux.e.INVCUBIC_MODE, this._textureMatrix = Px.b.Identity()) : this._renderTarget = gx.uN().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== Yx && (this.samples = Yx)))
      }
      createDepthStencilTexture() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Ux = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(xx, px, gx, Zx, Px, Ux)
      }
      _processSizeParameter(xx) {
        if (xx.ratio) {
          this._sizeRatio = xx.ratio;
          const px = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(px.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(px.getRenderHeight(), this._sizeRatio)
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
          const xx = this.pG();
          if (!xx) return;
          this._postProcessManager = new bx.d(xx), this._postProcesses = new Array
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
        const px = this._postProcesses.indexOf(xx); - 1 !== px && (this._postProcesses.splice(px, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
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
        const px = this._size.depth;
        return px || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(xx) {
        const px = Math.max(1, this.getRenderSize() * xx);
        this.resize(px)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(xx) {
        const px = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const gx = this.pG();
        gx && (this._processSizeParameter(xx), this._renderTarget = px ? gx.uN().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : gx.uN().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(xx, px)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => gx(57260))).then((xx => this._dumpTools = xx))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const xx = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), xx
      }
      _render() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = this.pG();
        if (!gx) return;
        void 0 !== this.useCameraPostProcesses && (xx = this.useCameraPostProcesses);
        const Zx = gx.uN();
        if (Zx._debugPushGroup && Zx._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Px = 0; Px < 6; Px++) this._renderToTarget(Px, xx, px), gx.incrementRenderId(), gx.resetCachedMaterial();
          else this._renderToTarget(0, xx, px);
        else
          for (let Px = 0; Px < this.getRenderLayers(); Px++) this._renderToTarget(0, xx, px, Px), gx.incrementRenderId(), gx.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), Zx._debugPopGroup && Zx._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(xx, px) {
        const gx = xx * px,
          Zx = (0, Fx.l)(gx + 16384 / (128 + gx));
        return Math.min((0, Fx.d)(xx), Zx)
      }
      _bindFrameBuffer() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gx = this.pG();
        if (!gx) return;
        const Zx = gx.uN();
        this._renderTarget && Zx.bindFramebuffer(this._renderTarget, this.isCube ? xx : void 0, void 0, void 0, this.ignoreCameraViewport, 0, px)
      }
      _unbindFrameBuffer(xx, px) {
        this._renderTarget && xx.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(px)
        }))
      }
      _prepareFrame(xx, px, gx, Zx) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(px, gx) : Zx && xx.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(px, gx)
      }
      _renderToTarget(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Px = this.pG();
        if (!Px) return;
        const Ux = Px.uN();
        this._currentFaceIndex = xx, this._currentLayer = Zx, this._currentUseCameraPostProcess = px, this._currentDumpForDebug = gx, this._prepareFrame(Px, xx, Zx, px), this._objectRenderer.render(xx + Zx, !0), this._unbindFrameBuffer(Ux, xx), this._texture && this.isCube && 5 === xx && Ux.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(xx, px, gx, Zx)
      }
      setRenderingAutoClearDepthStencil(xx, px) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(xx, px)
      }
      clone() {
        const xx = this.getSize(),
          px = new cx(this.name, xx, this.pG(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return px.hasAlpha = this.hasAlpha, px.level = this.level, px.coordinatesMode = this.coordinatesMode, this.renderList && (px.renderList = this.renderList.slice(0)), px
      }
      serialize() {
        if (!this.name) return null;
        const xx = super.serialize();
        if (xx.renderTargetSize = this.getRenderSize(), xx.renderList = [], this.renderList)
          for (let px = 0; px < this.renderList.length; px++) xx.renderList.push(this.renderList[px].id);
        return xx
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.pG().uN().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const xx = this.pG();
        if (!xx) return;
        let px = xx.customRenderTargets.indexOf(this);
        px >= 0 && xx.customRenderTargets.splice(px, 1);
        for (const gx of xx.cameras) px = gx.customRenderTargets.indexOf(this), px >= 0 && gx.customRenderTargets.splice(px, 1);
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
    cx.REFRESHRATE_RENDER_ONCE = lx.REFRESHRATE_RENDER_ONCE, cx.REFRESHRATE_RENDER_ONEVERYFRAME = lx.REFRESHRATE_RENDER_ONEVERYFRAME, cx.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = lx.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(cx.prototype, "noPrePassRenderer") || Object.defineProperty(cx.prototype, "noPrePassRenderer", (0, Ix.h)("RenderTargetTexture", "noPrePassRenderer"))
  },
  57230: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx,
      g: () => kx
    });
    var Zx = gx(44259),
      Px = gx(41721),
      Ux = gx(40693),
      bx = gx(43973),
      Fx = gx(44422);
    const fx = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class zx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fx;
        this._fullscreenViewport = new Px.d(0, 0, 1, 1);
        const gx = px.positions ?? fx.positions,
          Ux = px.indices ?? fx.indices;
        this.engine = xx, this._vertexBuffers = {
          [Zx.h.PositionKind]: new Zx.h(xx, gx, Zx.h.PositionKind, !1, !1, 2)
        }, this._indexBuffer = xx.createIndexBuffer(Ux), this._indexBufferLength = Ux.length, this._onContextRestoredObserver = xx.SN.add((() => {
          this._indexBuffer = xx.createIndexBuffer(Ux);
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
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = px, this.engine.stencilState.stencilTest = gx, this.engine.enableEffect(xx.drawWrapper), this.bindBuffers(xx.effect), xx.onApplyObservable.notifyObservers({})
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
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!xx.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const gx = null === px ? null : this._isRenderTargetTexture(px) ? px.renderTarget : px;
        gx && this.engine.bindFramebuffer(gx), this.applyEffectWrapper(xx), this.draw(), gx && this.engine.unBindFramebuffer(gx), this.restoreStates()
      }
      dispose() {
        const xx = this._vertexBuffers[Zx.h.PositionKind];
        xx && (xx.dispose(), delete this._vertexBuffers[Zx.h.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.SN.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class kx {
      static RegisterShaderCodeProcessing(xx, px) {
        px ? kx._CustomShaderCodeProcessing[xx ?? ""] = px : delete kx._CustomShaderCodeProcessing[xx ?? ""]
      }
      static _GetShaderCodeProcessing(xx) {
        return kx._CustomShaderCodeProcessing[xx] ?? kx._CustomShaderCodeProcessing[""]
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
        this.alphaMode = 0, this.onEffectCreatedObservable = new Ux.d(void 0, !0), this.onApplyObservable = new Ux.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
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
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.SN.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Fx.e(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const px = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, px, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Zx = arguments.length > 2 ? arguments[2] : void 0,
          Px = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Px && this._importPromises.push(...Px);
        const Ux = this.options.engine.isWebGPU && !kx.ForceGLSL;
        this._gatherImports(Ux, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Ux && this._webGPUReady ? gx.e(724).then((() => gx(67752))) : gx.e(713).then((() => gx(67621)))), void 0 !== Zx && Zx(Ux, this._importPromises), Ux && this._webGPUReady && (this.options.shaderLanguage = 1), xx || this.updateEffect(px)
      }
      updateEffect() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zx = arguments.length > 3 ? arguments[3] : void 0,
          Px = arguments.length > 4 ? arguments[4] : void 0,
          Ux = arguments.length > 5 ? arguments[5] : void 0,
          Fx = arguments.length > 6 ? arguments[6] : void 0,
          fx = arguments.length > 7 ? arguments[7] : void 0;
        const zx = kx._GetShaderCodeProcessing(this.name);
        if (zx?.defineCustomBindings) {
          const Zx = px?.slice() ?? [];
          Zx.push(...this.options.uniforms);
          const Px = gx?.slice() ?? [];
          Px.push(...this.options.samplers), xx = zx.defineCustomBindings(this.name, xx, Zx, Px), px = Zx, gx = Px
        }
        this.options.defines = xx || "";
        const sx = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let ax;
        ax = this.options.extraInitializationsAsync ? async () => {
          await (sx?.()), await this.options.extraInitializationsAsync()
        }: sx, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Fx ?? this._shaderPath.vertex,
          fragment: fx ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: px || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: gx || this.options.samplers,
          defines: null !== xx ? xx : "",
          fallbacks: null,
          onCompiled: Px ?? this.options.onCompiled,
          onError: Ux ?? null,
          indexParameters: Zx || this.options.indexParameters,
          processCodeAfterIncludes: zx?.processCodeAfterIncludes ? (xx, px) => zx.processCodeAfterIncludes(this.name, xx, px) : null,
          processFinalCode: zx?.processFinalCode ? (xx, px) => zx.processFinalCode(this.name, xx, px) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: ax
        }, this.options.engine) : this._drawWrapper.effect = new bx.e(this._shaderPath, this.options.attributeNames, px || this.options.uniforms, gx || this.options.samplerNames, this.options.engine, xx, void 0, Px || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, ax), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !xx && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), kx._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.uN().SN.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    kx.ForceGLSL = !1, kx._CustomShaderCodeProcessing = {}
  },
  57260: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      Dispose: () => vx,
      DumpData: () => cx,
      DumpDataAsync: () => Ix,
      DumpFramebuffer: () => lx,
      DumpTools: () => dx,
      EncodeImageAsync: () => Nx,
      RegisterDumpTools: () => qx
    });
    var Zx = gx(44117),
      Px = gx(57230),
      Ux = gx(44214),
      bx = gx(40700),
      Fx = gx(40687),
      fx = gx(42401),
      zx = gx(44177),
      kx = gx(44122);
    let sx = null;
    async function ax() {
      return sx || (sx = async function() {
        const xx = Fx.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        xx instanceof OffscreenCanvas && fx.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: px
        } = await Promise.resolve().then((() => gx(43970)));
        if (!px.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const Zx = new px(xx, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Fx.b.Instances.pop(), Fx.b.OnEnginesDisposedObservable.add((xx => {
          Zx && xx !== Zx && !Zx.Iy && 0 === Fx.b.Instances.length && vx()
        })), Zx.getCaps().parallelShaderCompile = void 0;
        const Ux = new Px.e(Zx),
          {
            passPixelShader: bx
          } = await gx.e(732).then((() => gx(67818))),
          zx = new Px.g({
            engine: Zx,
            name: bx.name,
            fragmentShader: bx.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: xx,
          dumpEngine: {
            engine: Zx,
            renderer: Ux,
            wrapper: zx
          }
        }
      }()), await sx
    }
    let wx = (() => {
      var xx;
      let px, gx = [];
      return xx = class {
        static async EncodeImageAsync(xx, px, gx, Zx, Px, bx) {
          const Fx = await ax(),
            fx = Fx.dumpEngine;
          fx.engine.setSize(px, gx, !0);
          const zx = fx.engine.createRawTexture(xx, px, gx, 5, !1, !Px, 1);
          return fx.renderer.setViewport(), fx.renderer.applyEffectWrapper(fx.wrapper), fx.wrapper.effect._bindTexture("textureSampler", zx), fx.renderer.draw(), zx.dispose(), await new Promise(((xx, px) => {
            Ux.e.ToBlob(Fx.canvas, (gx => {
              gx ? xx(gx) : px(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), Zx, bx)
          }))
        }
      }, (() => {
        const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [kx.j], (0, Zx.h)(xx, null, px, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: xx => "EncodeImageAsync" in xx,
            get: xx => xx.EncodeImageAsync
          },
          metadata: Px
        }, null, gx), Px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Px
        }), (0, Zx.l)(xx, gx)
      })(), xx
    })();
    const Nx = wx.EncodeImageAsync;
    async function lx(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ux = arguments.length > 5 ? arguments[5] : void 0,
        bx = arguments.length > 6 ? arguments[6] : void 0;
      const Fx = await gx.readPixels(0, 0, xx, px);
      cx(xx, px, new Uint8Array(Fx.buffer), Zx, Px, Ux, !0, void 0, bx)
    }
    async function Ix(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Px = arguments.length > 4 ? arguments[4] : void 0,
        Fx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        kx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        sx = arguments.length > 7 ? arguments[7] : void 0;
      if (gx instanceof Float32Array) {
        const xx = new Uint8Array(gx.length);
        let px = gx.length;
        for (; px--;) {
          const Zx = gx[px];
          xx[px] = Math.round(255 * (0, bx.Clamp)(Zx))
        }
        gx = xx
      }
      const ax = await wx.EncodeImageAsync(gx, xx, px, Zx, Fx, sx);
      void 0 !== Px && Ux.e.DownloadBlob(ax, Px), ax.type !== Zx && fx.c.Warn(`DumpData: The requested mimeType '${Zx}' is not supported. The result has mimeType '${ax.type}' instead.`);
      const Nx = await ax.arrayBuffer();
      return kx ? Nx : `data:${Zx};base64,${(0,zx.i)(Nx)}`
    }

    function cx(xx, px, gx, Zx) {
      let Px = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Px || Zx || (Px = ""), Ix(xx, px, gx, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Px, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((xx => {
        Zx && Zx(xx)
      }))
    }

    function vx() {
      sx && (sx?.then((xx => {
        xx.canvas instanceof HTMLCanvasElement && xx.canvas.remove(), xx.dumpEngine && (xx.dumpEngine.engine.dispose(), xx.dumpEngine.renderer.dispose(), xx.dumpEngine.wrapper.dispose())
      })), sx = null)
    }
    const dx = {
      DumpData: cx,
      DumpDataAsync: Ix,
      DumpFramebuffer: lx,
      Dispose: vx
    };
    let Yx = !1;

    function qx() {
      if (Yx) return;
      Yx = !0;
      Ux.e.DumpData = cx, Ux.e.DumpDataAsync = Ix, Ux.e.DumpFramebuffer = lx
    }
  },
  57245: (xx, px, gx) => {
    gx.d(px, {
      e: () => wx,
      i: () => Nx,
      k: () => lx
    });
    var Zx = gx(44572),
      Px = gx(57253),
      Ux = gx(44117),
      bx = gx(57221),
      Fx = gx(44143),
      fx = gx(57256),
      zx = gx(44122);
    class kx extends bx.e {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(xx, px) {
        let gx = arguments.length > 4 ? arguments[4] : void 0;
        const Zx = {
          size: "number" === typeof px ? px : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: gx,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...px
        };
        super(xx, fx.f.FragmentUrl, {
          effectWrapper: "number" !== typeof px && px.effectWrapper ? void 0 : new fx.f(xx, gx, Zx),
          ...Zx
        })
      }
      static _Parse(xx, px, gx, Zx) {
        return Fx.e.Parse((() => new kx(xx.name, xx.options, px, xx.renderTargetSamplingMode, xx._engine, xx.reusable)), xx, gx, Zx)
      }
    }(() => {
      var xx;
      let px, gx = bx.e,
        Zx = [];
      xx = class extends gx {
        get face() {
          return this._effectWrapper.face
        }
        set face(xx) {
          this._effectWrapper.face = xx
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(xx, px) {
          let gx = arguments.length > 4 ? arguments[4] : void 0;
          const Px = {
            size: "number" === typeof px ? px : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: gx,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...px
          };
          super(xx, fx.f.FragmentUrl, {
            effectWrapper: "number" !== typeof px && px.effectWrapper ? void 0 : new fx.c(xx, gx, Px),
            ...Px
          }), (0, Ux.l)(this, Zx)
        }
        static _Parse(px, gx, Zx, Px) {
          return Fx.e.Parse((() => new xx(px.name, px.options, gx, px.renderTargetSamplingMode, px._engine, px.reusable)), px, Zx, Px)
        }
      }, (() => {
        const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(gx[Symbol.metadata] ?? null) : void 0;
        px = [(0, zx.L)()], (0, Ux.h)(xx, null, px, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: xx => "face" in xx,
            get: xx => xx.face
          },
          metadata: Px
        }, null, Zx), Px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Px
        })
      })()
    })();
    var sx = gx(40700),
      ax = gx(44190);

    function wx(xx, px, gx, Zx, Px, Ux, Fx, fx) {
      const zx = px.uN();
      return px.isReady = !1, Px = Px ?? px.samplingMode, Zx = Zx ?? px.type, Ux = Ux ?? px.format, Fx = Fx ?? px.width, fx = fx ?? px.height, -1 === Zx && (Zx = 0), new Promise((kx => {
        const sx = new bx.e("postprocess", xx, null, null, 1, null, Px, zx, !1, void 0, Zx, void 0, null, !1, Ux);
        sx.externalTextureSamplerBinding = !0;
        const ax = zx.createRenderTargetTexture({
          width: Fx,
          height: fx
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: Px,
          type: Zx,
          format: Ux
        });
        sx.onEffectCreatedObservable.addOnce((xx => {
          xx.executeWhenCompiled((() => {
            sx.onApply = xx => {
              xx._bindTexture("textureSampler", px), xx.setFloat2("scale", 1, 1)
            }, gx.postProcessManager.directRender([sx], ax, !0), zx.restoreDefaultFramebuffer(), zx._releaseTexture(px), sx && sx.dispose(), ax._swapAndDie(px), px.type = Zx, px.format = 5, px.isReady = !0, kx(px)
          }))
        }))
      }))
    }
    async function Nx(xx, px, Ux) {
      let Fx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        zx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        kx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(xx) {
        if (xx.isReady()) return;
        if (xx.loadingError) throw new Error(xx.errorObject?.message || `Texture ${xx.name} errored while loading.`);
        const px = xx.onLoadObservable;
        if (px) return await new Promise((xx => px.addOnce((() => xx()))));
        const gx = xx._texture?.onLoadedObservable;
        if (gx) return await new Promise((xx => gx.addOnce((() => xx()))));
        throw new Error(`Cannot determine readiness of texture ${xx.name}.`)
      }(xx);
      const ax = xx.getInternalTexture(),
        wx = xx.is3D || !!ax?.is3D,
        {
          width: Nx,
          height: lx
        } = xx.getSize(),
        Ix = px ?? Nx,
        cx = Ux ?? lx;
      if (zx || wx || function(xx) {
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
        }(xx.textureFormat) || Ix !== Nx || cx !== lx) {
        if (xx.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${zx?"RTT":"compression"} is not supported.`);
        return await async function(xx, px, Ux, Fx, fx) {
          let zx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const kx = xx.pG(),
            sx = kx.uN(),
            ax = xx.getInternalTexture(),
            wx = xx.is3D || !!ax?.is3D;
          let Nx;
          if (sx.isWebGPU ? wx ? await gx.e(728).then((() => gx(67792))) : xx.isCube ? await gx.e(729).then((() => gx(67800))) : await gx.e(730).then((() => gx(67804))) : wx ? await gx.e(725).then((() => gx(67772))) : xx.isCube ? await gx.e(726).then((() => gx(67775))) : await gx.e(727).then((() => gx(67783))), wx) Nx = new bx.e("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: Zx.e.NEAREST_NEAREST_MIPNEAREST,
            engine: sx,
            shaderLanguage: sx.isWebGPU ? 1 : 0
          });
          else if (xx.isCube) {
            const xx = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            Nx = new bx.e("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: Zx.e.NEAREST_NEAREST_MIPNEAREST,
              engine: sx,
              defines: xx[Fx],
              shaderLanguage: sx.isWebGPU ? 1 : 0
            })
          } else Nx = new bx.e("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: Zx.e.NEAREST_NEAREST_MIPNEAREST,
            engine: sx,
            shaderLanguage: sx.isWebGPU ? 1 : 0
          });
          await new Promise((xx => {
            Nx.onEffectCreatedObservable.addOnce((px => {
              px.executeWhenCompiled((() => {
                xx(0)
              }))
            }))
          }));
          const lx = new Px.d("temp", {
            width: px,
            height: Ux
          }, kx, !1);
          Nx.onApply = function(px) {
            px.setTexture("textureSampler", xx), px.setFloat("lod", fx), px.setInt("gamma", xx.gammaSpace ? 1 : 0), wx && px.setFloat("slice", zx)
          };
          try {
            if (lx.renderTarget && ax) {
              const gx = ax.samplingMode;
              0 !== fx ? xx.updateSamplingMode(Zx.e.NEAREST_NEAREST_MIPNEAREST) : xx.updateSamplingMode(Zx.e.NEAREST_NEAREST), kx.postProcessManager.directRender([Nx], lx.renderTarget, !0), xx.updateSamplingMode(gx);
              const Px = await sx.readPixels(0, 0, px, Ux),
                bx = new Uint8Array(Px.buffer, Px.byteOffset, Px.byteLength);
              return sx.unBindFramebuffer(lx.renderTarget), bx
            }
            throw Error("Render to texture failed.")
          } finally {
            lx.dispose(), Nx.dispose()
          }
        }(xx, Ix, cx, Fx, fx, kx)
      }
      let vx = await xx.readPixels(Fx, fx);
      if (!vx) throw new Error(`Failed to read pixels from texture ${xx.name}.`);
      if (vx instanceof Float32Array) {
        const xx = new Uint8Array(vx.length);
        let px = vx.length;
        for (; px--;) {
          const gx = vx[px];
          xx[px] = Math.round(255 * (0, sx.Clamp)(gx))
        }
        vx = xx
      }
      const dx = Ix * cx,
        Yx = 4 * dx;
      if (vx.length !== Yx) {
        const xx = 0 === dx ? 0 : vx.length / dx;
        if (1 === xx || 2 === xx || 3 === xx) {
          const px = new Uint8Array(Yx);
          for (let gx = 0, Zx = 0, Px = 0; gx < dx; gx++, Px += 4) {
            const gx = vx[Zx++];
            if (1 === xx) {
              px[Px] = gx, px[Px + 1] = gx, px[Px + 2] = gx, px[Px + 3] = 255;
              continue
            }
            const Ux = vx[Zx++];
            2 !== xx ? (px[Px] = gx, px[Px + 1] = Ux, px[Px + 2] = vx[Zx++], px[Px + 3] = 255) : (px[Px] = gx, px[Px + 1] = Ux, px[Px + 2] = 0, px[Px + 3] = 255)
          }
          return px
        }
      }
      return vx
    }
    const lx = {
      CreateResizedCopy: function(xx, px, gx) {
        let Ux = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const bx = xx.pG(),
          Fx = bx.uN(),
          fx = new Px.d("resized" + xx.name, {
            width: px,
            height: gx
          }, bx, !xx.noMipmap, !0, xx._texture.type, !1, xx.samplingMode, !1);
        fx.wrapU = xx.wrapU, fx.wrapV = xx.wrapV, fx.uOffset = xx.uOffset, fx.vOffset = xx.vOffset, fx.uScale = xx.uScale, fx.vScale = xx.vScale, fx.uAng = xx.uAng, fx.vAng = xx.vAng, fx.wAng = xx.wAng, fx.coordinatesIndex = xx.coordinatesIndex, fx.level = xx.level, fx.anisotropicFilteringLevel = xx.anisotropicFilteringLevel, fx._texture.isReady = !1, xx.wrapU = Zx.e.CLAMP_ADDRESSMODE, xx.wrapV = Zx.e.CLAMP_ADDRESSMODE;
        const zx = new kx("pass", 1, null, Ux ? Zx.e.BILINEAR_SAMPLINGMODE : Zx.e.NEAREST_SAMPLINGMODE, Fx, !1, 0);
        return zx.externalTextureSamplerBinding = !0, zx.onEffectCreatedObservable.addOnce((px => {
          px.executeWhenCompiled((() => {
            zx.onApply = function(px) {
              px.setTexture("textureSampler", xx)
            };
            const px = fx.renderTarget;
            px && (bx.postProcessManager.directRender([zx], px), Fx.unBindFramebuffer(px), fx.disposeFramebufferObjects(), zx.dispose(), fx.getInternalTexture().isReady = !0)
          }))
        })), fx
      },
      ApplyPostProcess: wx,
      ToHalfFloat: ax.g,
      FromHalfFloat: ax.e,
      GetTextureDataAsync: Nx
    }
  },
  57221: (xx, px, gx) => {
    gx.d(px, {
      e: () => Nx
    });
    var Zx = gx(44117),
      Px = gx(44223),
      Ux = gx(40693),
      bx = gx(40666),
      Fx = gx(43973),
      fx = gx(44122),
      zx = gx(44143),
      kx = gx(40711),
      sx = gx(44021),
      ax = gx(44051),
      wx = gx(57230);
    let Nx = (() => {
        var xx;
        let px, Fx, sx, Nx, lx, cx, vx, dx, Yx, qx, hx, nx, ox, Lx, Tx, Cx, Hx = [],
          Bx = [],
          ex = [],
          Xx = [],
          yx = [],
          Dx = [],
          Jx = [],
          Qx = [],
          Kx = [],
          Wx = [],
          tx = [],
          Ox = [],
          Vx = [],
          Mx = [],
          Gx = [],
          Sx = [],
          ux = [],
          ix = [],
          rx = [],
          mx = [],
          Ex = [],
          jx = [],
          Rx = [],
          Ax = [],
          xp = [],
          pp = [],
          gp = [],
          Zp = [],
          Pp = [];
        return xx = class {
          static get ForceGLSL() {
            return wx.g.ForceGLSL
          }
          static set ForceGLSL(xx) {
            wx.g.ForceGLSL = xx
          }
          static RegisterShaderCodeProcessing(xx, px) {
            wx.g.RegisterShaderCodeProcessing(xx, px)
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
            return this.zpx
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.Egx(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(px, gx, Fx, fx, zx, kx) {
            let sx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              ax = arguments.length > 7 ? arguments[7] : void 0,
              Nx = arguments.length > 8 ? arguments[8] : void 0,
              lx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              cx = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              vx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              dx = arguments.length > 12 ? arguments[12] : void 0,
              Yx = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              qx = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              hx = arguments.length > 15 ? arguments[15] : void 0,
              nx = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Zx.l)(this, Hx), null), this.uniqueId = (0, Zx.l)(this, Bx, void 0), this.width = ((0, Zx.l)(this, ex), (0, Zx.l)(this, Xx, -1)), this.height = ((0, Zx.l)(this, yx), (0, Zx.l)(this, Dx, -1)), this.nodeMaterialSource = ((0, Zx.l)(this, Jx), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Zx.l)(this, Qx, void 0), this.clearColor = ((0, Zx.l)(this, Kx), (0, Zx.l)(this, Wx, void 0)), this.autoClear = ((0, Zx.l)(this, tx), (0, Zx.l)(this, Ox, !0)), this.forceAutoClearInAlphaMode = ((0, Zx.l)(this, Vx), (0, Zx.l)(this, Mx, !1)), this.alphaConstants = ((0, Zx.l)(this, Gx), (0, Zx.l)(this, Sx, void 0)), this.animations = ((0, Zx.l)(this, ux), []), this.enablePixelPerfectMode = (0, Zx.l)(this, ix, !1), this.forceFullscreenViewport = ((0, Zx.l)(this, rx), (0, Zx.l)(this, mx, !0)), this.inspectableCustomProperties = (0, Zx.l)(this, Ex), this.scaleMode = (0, Zx.l)(this, jx, 1), this.alwaysForcePOT = ((0, Zx.l)(this, Rx), (0, Zx.l)(this, Ax, !1)), this._samples = ((0, Zx.l)(this, xp), (0, Zx.l)(this, pp, 1)), this.adaptScaleToCurrentViewport = ((0, Zx.l)(this, gp), (0, Zx.l)(this, Zp, !1)), this.doNotSerialize = ((0, Zx.l)(this, Pp), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Px.i(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new bx.m(1, 1), this._texelSize = bx.m.Zero(), this.onActivateObservable = new Ux.d, this.onSizeChangedObservable = new Ux.d, this.onApplyObservable = new Ux.d, this.onBeforeRenderObservable = new Ux.d, this.onAfterRenderObservable = new Ux.d, this.sG = new Ux.d, Ix();
            let ox, Lx = 1,
              Tx = null;
            if (Fx && !Array.isArray(Fx)) {
              const xx = Fx;
              Fx = xx.uniforms ?? null, fx = xx.samplers ?? null, Lx = xx.size ?? 1, kx = xx.camera ?? null, sx = xx.samplingMode ?? 1, ax = xx.engine, Nx = xx.reusable, lx = Array.isArray(xx.defines) ? xx.defines.join("\n") : xx.defines ?? null, cx = xx.textureType ?? 0, vx = xx.vertexUrl ?? "postprocess", dx = xx.indexParameters, Yx = xx.blockCompilation ?? !1, qx = xx.textureFormat ?? 5, hx = xx.shaderLanguage ?? 0, Tx = xx.uniformBuffers ?? null, nx = xx.extraInitializations, ox = xx.effectWrapper
            } else zx && (Lx = "number" === typeof zx ? zx : {
              width: zx.width,
              height: zx.height
            });
            if (this._useExistingThinPostProcess = !!ox, this._effectWrapper = ox ?? new wx.g({
                name: px,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: gx,
                engine: ax || kx?.pG().uN(),
                uniforms: Fx,
                samplers: fx,
                uniformBuffers: Tx,
                defines: lx,
                vertexUrl: vx,
                indexParameters: dx,
                blockCompilation: !0,
                shaderLanguage: hx,
                extraInitializations: void 0
              }), this.name = px, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != kx ? (this.zpx = kx, this._scene = kx.pG(), kx.attachPostProcess(this), this._engine = this._scene.uN(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : ax && (this._engine = ax, this._engine.postProcesses.push(this)), this._options = Lx, this.renderTargetSamplingMode = sx || 1, this._reusable = Nx || !1, this._textureType = cx, this._textureFormat = qx, this._shaderLanguage = hx || 0, this._samplers = fx || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = gx, this._vertexUrl = vx, this._parameters = Fx || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Tx || [], this._indexParameters = dx, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const px = [];
              this._gatherImports(this._engine.isWebGPU && !xx.ForceGLSL, px), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(Yx, lx, nx, px)
            }
          }
          _gatherImports() {
            let xx = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? xx.push(Promise.all([gx.e(724).then((() => gx(67752)))])) : xx.push(Promise.all([gx.e(713).then((() => gx(67621)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          uN() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(xx) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = xx, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Px.i(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Zx = arguments.length > 3 ? arguments[3] : void 0,
              Px = arguments.length > 4 ? arguments[4] : void 0,
              Ux = arguments.length > 5 ? arguments[5] : void 0,
              bx = arguments.length > 6 ? arguments[6] : void 0,
              Fx = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(xx, px, gx, Zx, Px, Ux, bx, Fx), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(xx, px) {
            let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Px = 0; Px < this._textureCache.length; Px++)
              if (this._textureCache[Px].texture.width === xx.width && this._textureCache[Px].texture.height === xx.height && this._textureCache[Px].postProcessChannel === gx && this._textureCache[Px].texture._generateDepthBuffer === px.generateDepthBuffer && this._textureCache[Px].texture.samples === px.samples) return this._textureCache[Px].texture;
            const Zx = this._engine.createRenderTargetTexture(xx, px);
            return this._textureCache.push({
              texture: Zx,
              postProcessChannel: gx,
              lastUsedRenderId: -1
            }), Zx
          }
          _flushTextureCache() {
            const xx = this._renderId;
            for (let px = this._textureCache.length - 1; px >= 0; px--)
              if (xx - this._textureCache[px].lastUsedRenderId > 100) {
                let xx = !1;
                for (let gx = 0; gx < this._textures.length; gx++)
                  if (this._textures.data[gx] === this._textureCache[px].texture) {
                    xx = !0;
                    break
                  } xx || (this._textureCache[px].texture.dispose(), this._textureCache.splice(px, 1))
              }
          }
          resize(xx, px) {
            let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = xx, this.height = px;
            let Ux = null;
            if (gx)
              for (let fx = 0; fx < gx._postProcesses.length; fx++)
                if (null !== gx._postProcesses[fx]) {
                  Ux = gx._postProcesses[fx];
                  break
                } const bx = {
                width: this.width,
                height: this.height
              },
              Fx = {
                generateMipMaps: Zx,
                generateDepthBuffer: Px || Ux === this,
                generateStencilBuffer: (Px || Ux === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(bx, Fx, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(bx, Fx, 1)), this._texelSize.Egx(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let xx;
            if (this._shareOutputWithPostProcess) xx = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) xx = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let px;
              xx = this.inputTexture;
              for (let gx = 0; gx < this._textureCache.length; gx++)
                if (this._textureCache[gx].texture === xx) {
                  px = this._textureCache[gx];
                  break
                } px && (px.lastUsedRenderId = this._renderId)
            }
            return xx
          }
          activate(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              gx = arguments.length > 2 ? arguments[2] : void 0;
            const Zx = null === xx || void 0 !== xx.cameraRigMode ? xx || this.zpx : null,
              Px = Zx?.pG() ?? xx,
              Ux = Px.uN(),
              bx = Ux.getCaps().maxTextureSize,
              Fx = (px ? px.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              fx = (px ? px.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let zx = this._options.width || Fx,
              kx = this._options.height || fx;
            const sx = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let wx = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const xx = Ux.currentViewport;
                xx && (zx *= xx.width, kx *= xx.height)
              }(sx || this.alwaysForcePOT) && (this._options.width || (zx = Ux.needPOTTextures ? (0, ax.g)(zx, bx, this.scaleMode) : zx), this._options.height || (kx = Ux.needPOTTextures ? (0, ax.g)(kx, bx, this.scaleMode) : kx)), this.width === zx && this.height === kx && (wx = this._getTarget()) || this.resize(zx, kx, Zx, sx, gx), this._textures.forEach((xx => {
                xx.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(xx, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return wx || (wx = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.Egx(Fx / zx, fx / kx), this._engine.bindFramebuffer(wx, 0, Fx, fx, this.forceFullscreenViewport)) : (this._scaleRatio.Egx(1, 1), this._engine.bindFramebuffer(wx, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Zx), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Px.clearColor, Px._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), wx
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
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.uN().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), xx = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", xx?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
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
            let px;
            if (xx = xx || this.zpx, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (px = this._parentContainer.postProcesses.indexOf(this), px > -1 && this._parentContainer.postProcesses.splice(px, 1), this._parentContainer = null), px = this._engine.postProcesses.indexOf(this), -1 !== px && this._engine.postProcesses.splice(px, 1), this.sG.notifyObservers(), xx) {
              if (xx.detachPostProcess(this), px = xx._postProcesses.indexOf(this), 0 === px && xx._postProcesses.length > 0) {
                const xx = this.zpx._getFirstPostProcess();
                xx && xx.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const xx = zx.e.Serialize(this),
              px = this.getCamera() || this._scene && this._scene.activeCamera;
            return xx.customType = "BABYLON." + this.getClassName(), xx.cameraId = px ? px.id : null, xx.reusable = this._reusable, xx.textureType = this._textureType, xx.fragmentUrl = this._fragmentUrl, xx.parameters = this._parameters, xx.samplers = this._samplers, xx.uniformBuffers = this._uniformBuffers, xx.options = this._options, xx.defines = this._postProcessDefines, xx.textureFormat = this._textureFormat, xx.vertexUrl = this._vertexUrl, xx.indexParameters = this._indexParameters, xx
          }
          clone() {
            const px = this.serialize();
            px._engine = this._engine, px.cameraId = null;
            const gx = xx.Parse(px, this._scene, "");
            return gx ? (gx.onActivateObservable = this.onActivateObservable.clone(), gx.onSizeChangedObservable = this.onSizeChangedObservable.clone(), gx.onApplyObservable = this.onApplyObservable.clone(), gx.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), gx.onAfterRenderObservable = this.onAfterRenderObservable.clone(), gx._prePassEffectConfiguration = this._prePassEffectConfiguration, gx) : null
          }
          static Parse(xx, px, gx) {
            const Zx = (0, kx.e)(xx.customType);
            if (!Zx || !Zx._Parse) return null;
            const Px = px ? px.getCameraById(xx.cameraId) : null;
            return Zx._Parse(xx, Px, px, gx)
          }
          static _Parse(px, gx, Zx, Px) {
            return zx.e.Parse((() => new xx(px.name, px.fragmentUrl, px.parameters, px.samplers, px.options, gx, px.renderTargetSamplingMode, px._engine, px.reusable, px.defines, px.textureType, px.vertexUrl, px.indexParameters, !1, px.textureFormat)), px, Zx, Px)
          }
        }, (() => {
          const gx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          px = [(0, fx.L)()], Fx = [(0, fx.L)()], sx = [(0, fx.L)()], Nx = [(0, fx.L)()], lx = [(0, fx.L)()], cx = [(0, fx.q)()], vx = [(0, fx.L)()], dx = [(0, fx.L)()], Yx = [(0, fx.L)()], qx = [(0, fx.L)()], hx = [(0, fx.L)()], nx = [(0, fx.L)()], ox = [(0, fx.L)()], Lx = [(0, fx.L)()], Tx = [(0, fx.L)("samples")], Cx = [(0, fx.L)()], (0, Zx.h)(xx, null, Fx, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: xx => "name" in xx,
              get: xx => xx.name
            },
            metadata: gx
          }, null, Hx), (0, Zx.h)(xx, null, Yx, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "alphaMode" in xx,
              get: xx => xx.alphaMode
            },
            metadata: gx
          }, null, Hx), (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: xx => "uniqueId" in xx,
              get: xx => xx.uniqueId,
              set: (xx, px) => {
                xx.uniqueId = px
              }
            },
            metadata: gx
          }, Bx, ex), (0, Zx.h)(null, null, sx, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: xx => "width" in xx,
              get: xx => xx.width,
              set: (xx, px) => {
                xx.width = px
              }
            },
            metadata: gx
          }, Xx, yx), (0, Zx.h)(null, null, Nx, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: xx => "height" in xx,
              get: xx => xx.height,
              set: (xx, px) => {
                xx.height = px
              }
            },
            metadata: gx
          }, Dx, Jx), (0, Zx.h)(null, null, lx, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "renderTargetSamplingMode" in xx,
              get: xx => xx.renderTargetSamplingMode,
              set: (xx, px) => {
                xx.renderTargetSamplingMode = px
              }
            },
            metadata: gx
          }, Qx, Kx), (0, Zx.h)(null, null, cx, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "clearColor" in xx,
              get: xx => xx.clearColor,
              set: (xx, px) => {
                xx.clearColor = px
              }
            },
            metadata: gx
          }, Wx, tx), (0, Zx.h)(null, null, vx, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: xx => "autoClear" in xx,
              get: xx => xx.autoClear,
              set: (xx, px) => {
                xx.autoClear = px
              }
            },
            metadata: gx
          }, Ox, Vx), (0, Zx.h)(null, null, dx, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "forceAutoClearInAlphaMode" in xx,
              get: xx => xx.forceAutoClearInAlphaMode,
              set: (xx, px) => {
                xx.forceAutoClearInAlphaMode = px
              }
            },
            metadata: gx
          }, Mx, Gx), (0, Zx.h)(null, null, qx, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: xx => "alphaConstants" in xx,
              get: xx => xx.alphaConstants,
              set: (xx, px) => {
                xx.alphaConstants = px
              }
            },
            metadata: gx
          }, Sx, ux), (0, Zx.h)(null, null, hx, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "enablePixelPerfectMode" in xx,
              get: xx => xx.enablePixelPerfectMode,
              set: (xx, px) => {
                xx.enablePixelPerfectMode = px
              }
            },
            metadata: gx
          }, ix, rx), (0, Zx.h)(null, null, nx, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: xx => "forceFullscreenViewport" in xx,
              get: xx => xx.forceFullscreenViewport,
              set: (xx, px) => {
                xx.forceFullscreenViewport = px
              }
            },
            metadata: gx
          }, mx, Ex), (0, Zx.h)(null, null, ox, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "scaleMode" in xx,
              get: xx => xx.scaleMode,
              set: (xx, px) => {
                xx.scaleMode = px
              }
            },
            metadata: gx
          }, jx, Rx), (0, Zx.h)(null, null, Lx, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: xx => "alwaysForcePOT" in xx,
              get: xx => xx.alwaysForcePOT,
              set: (xx, px) => {
                xx.alwaysForcePOT = px
              }
            },
            metadata: gx
          }, Ax, xp), (0, Zx.h)(null, null, Tx, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: xx => "_samples" in xx,
              get: xx => xx._samples,
              set: (xx, px) => {
                xx._samples = px
              }
            },
            metadata: gx
          }, pp, gp), (0, Zx.h)(null, null, Cx, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: xx => "adaptScaleToCurrentViewport" in xx,
              get: xx => xx.adaptScaleToCurrentViewport,
              set: (xx, px) => {
                xx.adaptScaleToCurrentViewport = px
              }
            },
            metadata: gx
          }, Zp, Pp), gx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gx
          })
        })(), xx
      })(),
      lx = !1;

    function Ix() {
      lx || (lx = !0, sx.c.prototype.setTextureFromPostProcess = function(xx, px, gx) {
        let Zx = null;
        px && (px._forcedOutputTexture ? Zx = px._forcedOutputTexture : px._textures.data[px._currentRenderTextureInd] && (Zx = px._textures.data[px._currentRenderTextureInd])), this._bindTexture(xx, Zx?.texture ?? null, gx)
      }, sx.c.prototype.setTextureFromPostProcessOutput = function(xx, px, gx) {
        this._bindTexture(xx, px?._outputTexture?.texture ?? null, gx)
      }, Fx.e.prototype.setTextureFromPostProcess = function(xx, px) {
        this._engine.setTextureFromPostProcess(this._samplers[xx], px, xx)
      }, Fx.e.prototype.setTextureFromPostProcessOutput = function(xx, px) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[xx], px, xx)
      }, (0, kx.f)("BABYLON.PostProcess", Nx))
    }
  },
  57256: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      f: () => Ux
    });
    var Zx = gx(57230),
      Px = gx(40687);
    class Ux extends Zx.g {
      _gatherImports(xx, px) {
        xx ? (this._webGPUReady = !0, px.push(Promise.all([gx.e(731).then((() => gx(67813)))]))) : px.push(Promise.all([gx.e(732).then((() => gx(67818)))])), super._gatherImports(xx, px)
      }
      constructor(xx) {
        let px = arguments.length > 2 ? arguments[2] : void 0;
        const gx = {
          name: xx,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Px.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Ux.FragmentUrl,
          ...px
        };
        gx.engine || (gx.engine = Px.b.LastCreatedEngine), super(gx)
      }
    }
    Ux.FragmentUrl = "pass";
    class bx extends Zx.g {
      _gatherImports(xx, px) {
        xx ? (this._webGPUReady = !0, px.push(Promise.all([gx.e(733).then((() => gx(67820)))]))) : px.push(Promise.all([gx.e(734).then((() => gx(67829)))])), super._gatherImports(xx, px)
      }
      constructor(xx) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: xx,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Px.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: bx.FragmentUrl,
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
    bx.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);