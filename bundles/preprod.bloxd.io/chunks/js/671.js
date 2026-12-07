export const id = 671;
export const ids = [671];
export const modules = {
  57432: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => ib
    });
    var Yb = Qb(40655),
      Vb = Qb(40628),
      Hb = Qb(44671),
      Sb = Qb(44345),
      rb = Qb(44115),
      fb = Qb(42366),
      mb = Qb(44326),
      Ab = Qb(44362),
      Fb = Qb(40638),
      wb = Qb(44076),
      Xb = Qb(44306),
      Gb = Qb(44395);
    class Tb {
      get renderList() {
        return this._renderList
      }
      set renderList(bb) {
        this._renderList !== bb && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), bb && (this._unObserveRenderList = (0, Fb.e)(bb, this._renderListHasChanged)), this._renderList = bb)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(bb) {
        bb !== this._disableImageProcessing && (this._disableImageProcessing = bb, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(bb) {
        this._disableDepthPrePass = bb, this._renderingManager.disableDepthPrePass = bb
      }
      get name() {
        return this._name
      }
      set name(bb) {
        if (this._name !== bb) {
          if (this._name = bb, this._sceneUBOs)
            for (let bb = 0; bb < this._sceneUBOs.length; ++bb) this._sceneUBOs[bb].name = `Scene ubo #${bb} for ${this.name}`;
          if (this._scene)
            for (let bb = 0; bb < this._renderPassIds.length; ++bb) {
              const Lb = this._renderPassIds[bb];
              this._engine._renderPassNames[Lb] = `${this._name}#${bb}`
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
      setMaterialForRendering(bb, Lb) {
        let Qb;
        Qb = Array.isArray(bb) ? bb : [bb];
        for (let Yb = 0; Yb < Qb.length; ++Yb)
          for (let bb = 0; bb < this.options.numPasses; ++bb) {
            let Vb = Qb[Yb];
            Qb[Yb].P_ && (Vb = Qb[Yb].rFb), Vb.setMaterialForRenderPass(this._renderPassIds[bb], void 0 !== Lb ? Array.isArray(Lb) ? Lb[bb] : Lb : void 0)
          }
      }
      _freezeActiveMeshes(bb) {
        this._freezeActiveMeshesCancel = (0, wb.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, bb)
            for (let bb = 0; bb < this._activeMeshes.length; bb++) this._activeMeshes.data[bb]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((bb, Lb) => {
          this._freezeActiveMeshesCancel = null, Lb ? (fb.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), bb && fb.d.Error(bb)) : (fb.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), bb && (fb.d.Error(bb), bb.stack && fb.d.Error(bb.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let bb = 0; bb < this._activeMeshes.length; bb++) this._activeMeshes.data[bb]._unFreeze();
        this._isFrozen = !1
      }
      constructor(bb, Lb, Qb) {
        this._unObserveRenderList = null, this._renderListHasChanged = (bb, Lb) => {
          const Qb = this._renderList ? this._renderList.length : 0;
          if (0 === Lb && Qb > 0 || 0 === Qb)
            for (const Yb of this._scene.meshes) Yb._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new Yb.c, this.onAfterRenderObservable = new Yb.c, this.onBeforeRenderingManagerRenderObservable = new Yb.c, this.onAfterRenderingManagerRenderObservable = new Yb.c, this.onInitRenderingObservable = new Yb.c, this.onFinishRenderingObservable = new Yb.c, this.onFastPathRenderObservable = new Yb.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Xb.f(256), this._activeBoundingBoxes = new Xb.f(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = bb, this._scene = Lb, this._engine = this._scene.MG(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Qb
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Ab.d(Lb), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const bb of this._scene.lights) bb.getTypeID() === Gb.c.LIGHTTYPEID_CLUSTERED_CONTAINER && bb.isSupported && bb._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let bb = 0; bb < this.options.numPasses; ++bb) this._engine.releaseRenderPassId(this._renderPassIds[bb]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let bb = 0; bb < this.options.numPasses; ++bb) this._renderPassIds[bb] = this._engine.createRenderPassId(`${this.name}#${bb}`)
      }
      _createSceneUBO(bb, Lb) {
        const Qb = this._scene.MG(),
          Yb = new mb.b(Qb, void 0, Lb, bb, void 0, !1);
        return Yb.addUniform("viewProjection", 16), Lb && Yb.addUniform("viewProjectionR", 16), Yb.addUniform("view", 16), Yb.addUniform("projection", 16), Yb.addUniform("vEyePosition", 4), Yb.addUniform("inverseProjection", 16), Yb
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const bb = this._engine._currentRenderTarget,
          Lb = !(!bb || !bb.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const bb = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${bb} for ${this.name}`, Lb)), this._sceneUBOIsMultiview.push(Lb)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Lb && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Lb), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Lb);
        const Qb = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Qb.unbindEffect(), Qb
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(bb) {
        this._refreshRate = bb, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(bb, Lb) {
        this.prepareRenderList(), this.initRender(bb, Lb);
        const Qb = this._checkReadiness();
        return this.finishRender(), Qb
      }
      prepareRenderList() {
        const bb = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Lb = 0; Lb < this._waitingRenderList.length; Lb++) {
              const Qb = this._waitingRenderList[Lb],
                Yb = bb.getMeshById(Qb);
              Yb && this.renderList.push(Yb)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const bb = this._scene.meshes;
          for (let Lb = 0; Lb < bb.length; Lb++) {
            const Qb = bb[Lb];
            this.renderListPredicate(Qb) && this.renderList.push(Qb)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(bb, Lb) {
        const Qb = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Qb && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Qb.getViewMatrix(), Qb.getProjectionMatrix(!0)), this._scene._activeCamera = Qb, this._engine.setViewport(Qb.rigParent ? Qb.rigParent.viewport : Qb.viewport, bb, Lb)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const bb = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (bb.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), bb._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== bb.activeCamera && bb.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), bb.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[bb], this.onBeforeRenderObservable.notifyObservers(bb);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(bb);
        else {
          const Lb = this._prepareRenderingManager(bb),
            Qb = this._scene.getOutlineRenderer?.(),
            Yb = Qb?.enabled;
          Qb && (Qb.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(bb), this._renderingManager.render(this.customRenderFunction, Lb, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(bb), Qb && (Qb.enabled = Yb)
        }
        Lb || this.onAfterRenderObservable.notifyObservers(bb), this._engine.currentRenderPassId = Qb
      }
      _checkReadiness() {
        const bb = this._scene,
          Lb = this._engine.currentRenderPassId;
        let Qb = !0;
        bb.getViewMatrix() || bb.updateTransformMatrix();
        const Yb = this.options.numPasses;
        for (let Vb = 0; Vb < Yb && Qb; Vb++) {
          const Lb = this.renderList ? this.renderList : bb.frameGraph ? bb.meshes : bb.getActiveMeshes().data,
            Hb = this.renderList || bb.frameGraph ? Lb.length : bb.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Vb], this.onBeforeRenderObservable.notifyObservers(Vb);
          let Sb = null,
            rb = Hb;
          this.getCustomRenderList && (Sb = this.getCustomRenderList(Vb, Lb, Hb), Sb && (rb = Sb.length)), Sb || (Sb = Lb), this.options.doNotChangeAspectRatio || bb.updateTransformMatrix(!0);
          for (let bb = 0; bb < rb && Qb; ++bb) {
            const Lb = Sb[bb];
            if (!Lb.isEnabled() || Lb.isBlocked || !Lb.isVisible || !Lb.bC) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Lb, this.refreshRate, !0)) {
                Qb = !1;
                continue
              }
            } else if (!Lb.isReady(!0)) {
              Qb = !1;
              continue
            }
            let Yb = Lb._edgesRenderer,
              Vb = Lb.hasThinInstances;
            if (Lb.P_) {
              const bb = Lb.rFb;
              bb.edgesShareWithInstances && bb._edgesRenderer?.isEnabled && (Yb = bb._edgesRenderer, Vb = !0)
            } else Lb.SFb && Lb.edgesShareWithInstances && (Vb = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && Yb?.isEnabled && (Yb.isReady(Vb) || (Qb = !1))
          }
          if (this.renderParticles && bb.particlesEnabled) {
            const Lb = this.particleSystemList || bb.YC;
            for (const bb of Lb) bb.isReady() || (Qb = !1)
          }
          if (this.renderSprites && bb.spritesEnabled) {
            const Lb = this.spriteManagerList || bb.spriteManagers;
            if (Lb)
              for (const Yb of Lb) bb.activeCamera && 0 === (Yb.layerMask & bb.activeCamera.layerMask) || Yb.isReady && !Yb.isReady() && (Qb = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Vb), Yb > 1 && (bb.incrementRenderId(), bb.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Lb, Qb
      }
      _prepareRenderingManager() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = this._scene;
        let Yb, Vb, Hb = null;
        const Sb = this.renderList ? this.renderList : Qb.frameGraph ? Qb.meshes : Qb.getActiveMeshes().data,
          rb = this.renderList || Qb.frameGraph ? Sb.length : Qb.getActiveMeshes().length;
        if (this.getCustomRenderList && (Hb = this.getCustomRenderList(bb, Sb, rb)), Hb) Yb = Hb.length, Vb = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Lb && !this._engine.isWebGPU) return Sb;
          this._defaultRenderListPrepared = !0, Hb = Sb, Yb = rb, Vb = !this.renderList || this.forceLayerMaskCheck
        }
        const fb = Qb.activeCamera,
          mb = this.cameraForLOD ?? fb,
          Ab = Qb.getBoundingBoxRenderer?.();
        if (Qb._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Ab) {
            Ab.reset();
            for (let bb = 0; bb < this._activeBoundingBoxes.length; bb++) {
              const Lb = this._activeBoundingBoxes.data[bb];
              Ab.renderList.push(Lb)
            }
          }
          return Hb
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Ab && Ab.reset(), this.renderMeshes) {
          const bb = Qb.getRenderId(),
            Lb = Qb.getFrameId();
          for (let Sb = 0; Sb < Yb; Sb++) {
            const Yb = Hb[Sb];
            if (Yb && !Yb.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(Yb, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!Yb.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Hb, Sb;
              if (mb) {
                const bb = Yb._internalAbstractMeshDataInfo._currentLOD.get(mb);
                bb && bb[1] === Lb ? Hb = bb[0] : (Hb = Qb.customLODSelector ? Qb.customLODSelector(Yb, mb) : Yb.getLOD(mb), bb ? (bb[0] = Hb, bb[1] = Lb) : Yb._internalAbstractMeshDataInfo._currentLOD.set(mb, [Hb, Lb]))
              } else Hb = Yb;
              if (!Hb) continue;
              if (Hb !== Yb && 0 !== Hb.billboardMode && Hb.computeWorldMatrix(), Hb._preActivateForIntermediateRendering(bb), Sb = !(!Vb || !fb) && 0 === (Yb.layerMask & fb.layerMask), Yb.isEnabled() && Yb.isVisible && Yb.bC && !Sb) {
                if (this._activeMeshes.push(Yb), Hb._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Hb !== Yb && Hb._activate(bb, !0), this.enableBoundingBoxRendering && Ab && Ab._preActiveMesh(Yb), Yb._activate(bb, !0) && Yb.bC.length) {
                  Yb.P_ ? Yb._internalAbstractMeshDataInfo._actAsRegularMesh && (Hb = Yb) : Hb._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Hb._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Qb._prepareSkeleton(Hb);
                  for (let bb = 0; bb < Hb.bC.length; bb++) {
                    const Lb = Hb.bC[bb];
                    this.enableBoundingBoxRendering && Ab && Ab._evaluateSubMesh(Yb, Lb), this._renderingManager.dispatch(Lb, Hb)
                  }
                }
                Yb._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Ab && Lb)
          for (let Fb = 0; Fb < Ab.renderList.length; Fb++) {
            const bb = Ab.renderList.data[Fb];
            this._activeBoundingBoxes.push(bb)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const bb = this.particleSystemList || Qb.YC;
          for (let Lb = 0; Lb < bb.length; Lb++) {
            const Qb = bb[Lb],
              Yb = Qb.emitter;
            Qb.isStarted() && Yb && (!Yb.position || Yb.isEnabled()) && this._renderingManager.dispatchParticles(Qb)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Hb
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(bb, Lb, Qb, Yb)
      }
      setRenderingAutoClearDepthStencil(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(bb, Lb, Qb, Yb), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const bb = new Tb(this.name, this._scene, this.options);
        return this.renderList && (bb.renderList = this.renderList.slice(0)), bb
      }
      dispose() {
        const bb = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Lb = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Qb = 0; Qb < Lb; Qb++) {
          const Lb = bb[Qb];
          Lb && void 0 !== Lb.getMaterialForRenderPass(this.renderPassId) && Lb.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Qb of this._sceneUBOs) Qb.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === Tb.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Tb.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    Tb.REFRESHRATE_RENDER_ONCE = 0, Tb.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Tb.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var kb = Qb(44066);
    class ib extends Hb.f {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(bb) {
        this._objectRenderer.renderListPredicate = bb
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(bb) {
        this._objectRenderer.renderList = bb
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(bb) {
        this._objectRenderer.particleSystemList = bb
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(bb) {
        this._objectRenderer.getCustomRenderList = bb
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(bb) {
        this._objectRenderer.renderParticles = bb
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(bb) {
        this._objectRenderer.renderSprites = bb
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(bb) {
        this._objectRenderer.enableBoundingBoxRendering = bb
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(bb) {
        this._objectRenderer.enableOutlineRendering = bb
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(bb) {
        this._objectRenderer.forceLayerMaskCheck = bb
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(bb) {
        this._objectRenderer.activeCamera = bb
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(bb) {
        this._objectRenderer.cameraForLOD = bb
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(bb) {
        this._objectRenderer.disableImageProcessing = bb
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(bb) {
        this._objectRenderer.customIsReadyFunction = bb
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(bb) {
        this._objectRenderer.customRenderFunction = bb
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(bb) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(bb)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(bb) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(bb)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(bb) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(bb)
      }
      set onClear(bb) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(bb)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(bb) {
        this._objectRenderer._waitingRenderList = bb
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
      setMaterialForRendering(bb, Lb) {
        this._objectRenderer.setMaterialForRendering(bb, Lb)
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
      set boundingBoxSize(bb) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(bb)) return;
        this._boundingBoxSize = bb;
        const Lb = this.N_();
        Lb && Lb.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(bb, Lb, Qb) {
        let Sb, rb, mb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ab = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Fb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          wb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Xb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Hb.f.TRILINEAR_SAMPLINGMODE,
          Gb = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          kb = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          ib = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          ab = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          lb = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          Nb = arguments.length > 13 ? arguments[13] : void 0,
          sb = arguments.length > 14 ? arguments[14] : void 0,
          xb = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          zb = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Pb = !0,
          gb = !1;
        if ("object" === typeof mb) {
          const bb = mb;
          mb = !!bb.generateMipMaps, Ab = bb.doNotChangeAspectRatio ?? !0, Fb = bb.type ?? 0, wb = !!bb.isCube, Xb = bb.samplingMode ?? Hb.f.TRILINEAR_SAMPLINGMODE, Gb = bb.generateDepthBuffer ?? !0, kb = !!bb.generateStencilBuffer, ib = !!bb.isMulti, ab = bb.format ?? 5, lb = !!bb.delayAllocation, Nb = bb.samples, sb = bb.creationFlags, xb = !!bb.noColorAttachment, zb = !!bb.useSRGBBuffer, Sb = bb.colorAttachment, Pb = bb.gammaSpace ?? Pb, rb = bb.existingObjectRenderer, gb = !!bb.enableClusteredLights
        }
        if (super(null, Qb, !mb, void 0, Xb, void 0, void 0, void 0, void 0, ab), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new Yb.c, this.onAfterUnbindObservable = new Yb.c, this.onClearObservable = new Yb.c, this.onResizeObservable = new Yb.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Vb.l.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Qb = this.N_())) return;
        const Jb = this.N_().MG();
        this._gammaSpace = Pb, this._coordinatesMode = Hb.f.PROJECTION_MODE, this.name = bb, this.isRenderTarget = !0, this._initialSizeParameter = Lb, this._dontDisposeObjectRenderer = !!rb, this._processSizeParameter(Lb), this._objectRenderer = rb ?? new Tb(bb, Qb, {
          numPasses: wb ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Ab,
          enableClusteredLights: gb
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const bb = this._scene;
          if (!this._disableEngineStages)
            for (const Lb of bb._beforeRenderTargetClearStage) Lb.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Jb) : this.skipInitialClear || Jb.clear(this.clearColor ?? bb.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || bb.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Lb of bb._beforeRenderTargetDrawStage) Lb.action(this, this._currentFaceIndex, this._currentLayer);
          Jb._debugPushGroup && Jb._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Jb._debugPopGroup && Jb._debugPopGroup(), !this._disableEngineStages)
            for (const Lb of this._scene._afterRenderTargetDrawStage) Lb.action(this, this._currentFaceIndex, this._currentLayer);
          const bb = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Lb of this._scene._afterRenderTargetPostProcessStage) Lb.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = bb), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Jb) : fb.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Jb) : this.skipInitialClear || Jb.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Jb.onResizeObservable.add((() => {})), this._generateMipMaps = !!mb, this._doNotChangeAspectRatio = Ab, ib || (this._renderTargetOptions = {
          generateMipMaps: mb,
          type: Fb,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Gb,
          generateStencilBuffer: kb,
          samples: Nb,
          creationFlags: sb,
          noColorAttachment: xb,
          useSRGBBuffer: zb,
          colorAttachment: Sb,
          label: this.name
        }, this.samplingMode === Hb.f.NEAREST_SAMPLINGMODE && (this.wrapU = Hb.f.CLAMP_ADDRESSMODE, this.wrapV = Hb.f.CLAMP_ADDRESSMODE), lb || (wb ? (this._renderTarget = Qb.MG().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Hb.f.INVCUBIC_MODE, this._textureMatrix = Vb.c.Identity()) : this._renderTarget = Qb.MG().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== Nb && (this.samples = Nb)))
      }
      createDepthStencilTexture() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Hb = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(bb, Lb, Qb, Yb, Vb, Hb)
      }
      _processSizeParameter(bb) {
        if (bb.ratio) {
          this._sizeRatio = bb.ratio;
          const Lb = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Lb.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Lb.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = bb
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(bb) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(bb))
      }
      addPostProcess(bb) {
        if (!this._postProcessManager) {
          const bb = this.N_();
          if (!bb) return;
          this._postProcessManager = new Sb.c(bb), this._postProcesses = new Array
        }
        this._postProcesses.push(bb), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (bb)
            for (const bb of this._postProcesses) bb.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(bb) {
        if (!this._postProcesses) return;
        const Lb = this._postProcesses.indexOf(bb); - 1 !== Lb && (this._postProcesses.splice(Lb, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(bb) {
        this._objectRenderer.refreshRate = bb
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
        const bb = this._size.layers;
        if (bb) return bb;
        const Lb = this._size.depth;
        return Lb || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(bb) {
        const Lb = Math.max(1, this.getRenderSize() * bb);
        this.resize(Lb)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(bb) {
        const Lb = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Qb = this.N_();
        Qb && (this._processSizeParameter(bb), this._renderTarget = Lb ? Qb.MG().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Qb.MG().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(bb, Lb)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Qb(57446))).then((bb => this._dumpTools = bb))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const bb = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), bb
      }
      _render() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = this.N_();
        if (!Qb) return;
        void 0 !== this.useCameraPostProcesses && (bb = this.useCameraPostProcesses);
        const Yb = Qb.MG();
        if (Yb._debugPushGroup && Yb._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Vb = 0; Vb < 6; Vb++) this._renderToTarget(Vb, bb, Lb), Qb.incrementRenderId(), Qb.resetCachedMaterial();
          else this._renderToTarget(0, bb, Lb);
        else
          for (let Vb = 0; Vb < this.getRenderLayers(); Vb++) this._renderToTarget(0, bb, Lb, Vb), Qb.incrementRenderId(), Qb.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), Yb._debugPopGroup && Yb._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(bb, Lb) {
        const Qb = bb * Lb,
          Yb = (0, rb.n)(Qb + 16384 / (128 + Qb));
        return Math.min((0, rb.d)(bb), Yb)
      }
      _bindFrameBuffer() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qb = this.N_();
        if (!Qb) return;
        const Yb = Qb.MG();
        this._renderTarget && Yb.bindFramebuffer(this._renderTarget, this.isCube ? bb : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Lb)
      }
      _unbindFrameBuffer(bb, Lb) {
        this._renderTarget && bb.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Lb)
        }))
      }
      _prepareFrame(bb, Lb, Qb, Yb) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Lb, Qb) : Yb && bb.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Lb, Qb)
      }
      _renderToTarget(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Vb = this.N_();
        if (!Vb) return;
        const Hb = Vb.MG();
        this._currentFaceIndex = bb, this._currentLayer = Yb, this._currentUseCameraPostProcess = Lb, this._currentDumpForDebug = Qb, this._prepareFrame(Vb, bb, Yb, Lb), this._objectRenderer.render(bb + Yb, !0), this._unbindFrameBuffer(Hb, bb), this._texture && this.isCube && 5 === bb && Hb.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(bb, Lb, Qb, Yb)
      }
      setRenderingAutoClearDepthStencil(bb, Lb) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(bb, Lb)
      }
      clone() {
        const bb = this.getSize(),
          Lb = new ib(this.name, bb, this.N_(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Lb.hasAlpha = this.hasAlpha, Lb.level = this.level, Lb.coordinatesMode = this.coordinatesMode, this.renderList && (Lb.renderList = this.renderList.slice(0)), Lb
      }
      serialize() {
        if (!this.name) return null;
        const bb = super.serialize();
        if (bb.renderTargetSize = this.getRenderSize(), bb.renderList = [], this.renderList)
          for (let Lb = 0; Lb < this.renderList.length; Lb++) bb.renderList.push(this.renderList[Lb].id);
        return bb
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.N_().MG().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const bb = this.N_();
        if (!bb) return;
        let Lb = bb.customRenderTargets.indexOf(this);
        Lb >= 0 && bb.customRenderTargets.splice(Lb, 1);
        for (const Qb of bb.cameras) Lb = Qb.customRenderTargets.indexOf(this), Lb >= 0 && Qb.customRenderTargets.splice(Lb, 1);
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
    ib.REFRESHRATE_RENDER_ONCE = Tb.REFRESHRATE_RENDER_ONCE, ib.REFRESHRATE_RENDER_ONEVERYFRAME = Tb.REFRESHRATE_RENDER_ONEVERYFRAME, ib.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Tb.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(ib.prototype, "noPrePassRenderer") || Object.defineProperty(ib.prototype, "noPrePassRenderer", (0, kb.d)("RenderTargetTexture", "noPrePassRenderer"))
  },
  57420: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mb,
      f: () => Ab
    });
    var Yb = Qb(44337),
      Vb = Qb(41678),
      Hb = Qb(40655),
      Sb = Qb(44023),
      rb = Qb(44517);
    const fb = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class mb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fb;
        this._fullscreenViewport = new Vb.e(0, 0, 1, 1);
        const Qb = Lb.positions ?? fb.positions,
          Hb = Lb.indices ?? fb.indices;
        this.engine = bb, this._vertexBuffers = {
          [Yb.j.PositionKind]: new Yb.j(bb, Qb, Yb.j.PositionKind, !1, !1, 2)
        }, this._indexBuffer = bb.createIndexBuffer(Hb), this._indexBufferLength = Hb.length, this._onContextRestoredObserver = bb.pG.add((() => {
          this._indexBuffer = bb.createIndexBuffer(Hb);
          for (const bb in this._vertexBuffers) {
            this._vertexBuffers[bb]._rebuild()
          }
        }))
      }
      setViewport() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(bb)
      }
      bindBuffers(bb) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, bb)
      }
      applyEffectWrapper(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Lb, this.engine.stencilState.stencilTest = Qb, this.engine.enableEffect(bb.drawWrapper), this.bindBuffers(bb.effect), bb.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(bb) {
        return void 0 !== bb.renderTarget
      }
      render(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!bb.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Qb = null === Lb ? null : this._isRenderTargetTexture(Lb) ? Lb.renderTarget : Lb;
        Qb && this.engine.bindFramebuffer(Qb), this.applyEffectWrapper(bb), this.draw(), Qb && this.engine.unBindFramebuffer(Qb), this.restoreStates()
      }
      dispose() {
        const bb = this._vertexBuffers[Yb.j.PositionKind];
        bb && (bb.dispose(), delete this._vertexBuffers[Yb.j.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.pG.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Ab {
      static RegisterShaderCodeProcessing(bb, Lb) {
        Lb ? Ab._CustomShaderCodeProcessing[bb ?? ""] = Lb : delete Ab._CustomShaderCodeProcessing[bb ?? ""]
      }
      static _GetShaderCodeProcessing(bb) {
        return Ab._CustomShaderCodeProcessing[bb] ?? Ab._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(bb) {
        this.options.name = bb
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
      set effect(bb) {
        this._drawWrapper.effect = bb
      }
      constructor(bb) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new Hb.c(void 0, !0), this.onApplyObservable = new Hb.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...bb,
          name: bb.name || "effectWrapper",
          engine: bb.engine,
          uniforms: bb.uniforms || bb.uniformNames || [],
          uniformNames: void 0,
          samplers: bb.samplers || bb.samplerNames || [],
          samplerNames: void 0,
          attributeNames: bb.attributeNames || ["position"],
          uniformBuffers: bb.uniformBuffers || [],
          defines: bb.defines || "",
          useShaderStore: bb.useShaderStore || !1,
          vertexUrl: bb.vertexUrl || bb.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: bb.fragmentShader || "pass",
          indexParameters: bb.indexParameters,
          blockCompilation: bb.blockCompilation || !1,
          shaderLanguage: bb.shaderLanguage || 0,
          onCompiled: bb.onCompiled || void 0,
          extraInitializations: bb.extraInitializations || void 0,
          extraInitializationsAsync: bb.extraInitializationsAsync || void 0,
          useAsPostProcess: bb.useAsPostProcess ?? !1,
          allowEmptySourceTexture: bb.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), bb.vertexUrl || bb.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.pG.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new rb.e(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Lb = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Lb, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Yb = arguments.length > 2 ? arguments[2] : void 0,
          Vb = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Vb && this._importPromises.push(...Vb);
        const Hb = this.options.engine.isWebGPU && !Ab.ForceGLSL;
        this._gatherImports(Hb, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Hb && this._webGPUReady ? Qb.e(724).then((() => Qb(68189))) : Qb.e(713).then((() => Qb(68036)))), void 0 !== Yb && Yb(Hb, this._importPromises), Hb && this._webGPUReady && (this.options.shaderLanguage = 1), bb || this.updateEffect(Lb)
      }
      updateEffect() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Yb = arguments.length > 3 ? arguments[3] : void 0,
          Vb = arguments.length > 4 ? arguments[4] : void 0,
          Hb = arguments.length > 5 ? arguments[5] : void 0,
          rb = arguments.length > 6 ? arguments[6] : void 0,
          fb = arguments.length > 7 ? arguments[7] : void 0;
        const mb = Ab._GetShaderCodeProcessing(this.name);
        if (mb?.defineCustomBindings) {
          const Yb = Lb?.slice() ?? [];
          Yb.push(...this.options.uniforms);
          const Vb = Qb?.slice() ?? [];
          Vb.push(...this.options.samplers), bb = mb.defineCustomBindings(this.name, bb, Yb, Vb), Lb = Yb, Qb = Vb
        }
        this.options.defines = bb || "";
        const Fb = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let wb;
        wb = this.options.extraInitializationsAsync ? async () => {
          await (Fb?.()), await this.options.extraInitializationsAsync()
        }: Fb, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: rb ?? this._shaderPath.vertex,
          fragment: fb ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Lb || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Qb || this.options.samplers,
          defines: null !== bb ? bb : "",
          fallbacks: null,
          onCompiled: Vb ?? this.options.onCompiled,
          onError: Hb ?? null,
          indexParameters: Yb || this.options.indexParameters,
          processCodeAfterIncludes: mb?.processCodeAfterIncludes ? (bb, Lb) => mb.processCodeAfterIncludes(this.name, bb, Lb) : null,
          processFinalCode: mb?.processFinalCode ? (bb, Lb) => mb.processFinalCode(this.name, bb, Lb) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: wb
        }, this.options.engine) : this._drawWrapper.effect = new Sb.b(this._shaderPath, this.options.attributeNames, Lb || this.options.uniforms, Qb || this.options.samplerNames, this.options.engine, bb, void 0, Vb || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, wb), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !bb && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Ab._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.MG().pG.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Ab.ForceGLSL = !1, Ab._CustomShaderCodeProcessing = {}
  },
  57446: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      Dispose: () => ab,
      DumpData: () => ib,
      DumpDataAsync: () => kb,
      DumpFramebuffer: () => Tb,
      DumpTools: () => lb,
      EncodeImageAsync: () => Gb,
      RegisterDumpTools: () => sb
    });
    var Yb = Qb(44185),
      Vb = Qb(57420),
      Hb = Qb(44290),
      Sb = Qb(40659),
      rb = Qb(40647),
      fb = Qb(42366),
      mb = Qb(44250),
      Ab = Qb(44189);
    let Fb = null;
    async function wb() {
      return Fb || (Fb = async function() {
        const bb = rb.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        bb instanceof OffscreenCanvas && fb.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Lb
        } = await Promise.resolve().then((() => Qb(44018)));
        if (!Lb.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const Yb = new Lb(bb, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        rb.e.Instances.pop(), rb.e.OnEnginesDisposedObservable.add((bb => {
          Yb && bb !== Yb && !Yb.nC && 0 === rb.e.Instances.length && ab()
        })), Yb.getCaps().parallelShaderCompile = void 0;
        const Hb = new Vb.d(Yb),
          {
            passPixelShader: Sb
          } = await Qb.e(732).then((() => Qb(68241))),
          mb = new Vb.f({
            engine: Yb,
            name: Sb.name,
            fragmentShader: Sb.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: bb,
          dumpEngine: {
            engine: Yb,
            renderer: Hb,
            wrapper: mb
          }
        }
      }()), await Fb
    }
    let Xb = (() => {
      var bb;
      let Lb, Qb = [];
      return bb = class {
        static async EncodeImageAsync(bb, Lb, Qb, Yb, Vb, Sb) {
          const rb = await wb(),
            fb = rb.dumpEngine;
          fb.engine.setSize(Lb, Qb, !0);
          const mb = fb.engine.createRawTexture(bb, Lb, Qb, 5, !1, !Vb, 1);
          return fb.renderer.setViewport(), fb.renderer.applyEffectWrapper(fb.wrapper), fb.wrapper.effect._bindTexture("textureSampler", mb), fb.renderer.draw(), mb.dispose(), await new Promise(((bb, Lb) => {
            Hb.g.ToBlob(rb.canvas, (Qb => {
              Qb ? bb(Qb) : Lb(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), Yb, Sb)
          }))
        }
      }, (() => {
        const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [Ab.g], (0, Yb.i)(bb, null, Lb, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: bb => "EncodeImageAsync" in bb,
            get: bb => bb.EncodeImageAsync
          },
          metadata: Vb
        }, null, Qb), Vb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Vb
        }), (0, Yb.l)(bb, Qb)
      })(), bb
    })();
    const Gb = Xb.EncodeImageAsync;
    async function Tb(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Hb = arguments.length > 5 ? arguments[5] : void 0,
        Sb = arguments.length > 6 ? arguments[6] : void 0;
      const rb = await Qb.readPixels(0, 0, bb, Lb);
      ib(bb, Lb, new Uint8Array(rb.buffer), Yb, Vb, Hb, !0, void 0, Sb)
    }
    async function kb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Vb = arguments.length > 4 ? arguments[4] : void 0,
        rb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ab = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Fb = arguments.length > 7 ? arguments[7] : void 0;
      if (Qb instanceof Float32Array) {
        const bb = new Uint8Array(Qb.length);
        let Lb = Qb.length;
        for (; Lb--;) {
          const Yb = Qb[Lb];
          bb[Lb] = Math.round(255 * (0, Sb.Clamp)(Yb))
        }
        Qb = bb
      }
      const wb = await Xb.EncodeImageAsync(Qb, bb, Lb, Yb, rb, Fb);
      void 0 !== Vb && Hb.g.DownloadBlob(wb, Vb), wb.type !== Yb && fb.d.Warn(`DumpData: The requested mimeType '${Yb}' is not supported. The result has mimeType '${wb.type}' instead.`);
      const Gb = await wb.arrayBuffer();
      return Ab ? Gb : `data:${Yb};base64,${(0,mb.i)(Gb)}`
    }

    function ib(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Vb || Yb || (Vb = ""), kb(bb, Lb, Qb, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Vb, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((bb => {
        Yb && Yb(bb)
      }))
    }

    function ab() {
      Fb && (Fb?.then((bb => {
        bb.canvas instanceof HTMLCanvasElement && bb.canvas.remove(), bb.dumpEngine && (bb.dumpEngine.engine.dispose(), bb.dumpEngine.renderer.dispose(), bb.dumpEngine.wrapper.dispose())
      })), Fb = null)
    }
    const lb = {
      DumpData: ib,
      DumpDataAsync: kb,
      DumpFramebuffer: Tb,
      Dispose: ab
    };
    let Nb = !1;

    function sb() {
      if (Nb) return;
      Nb = !0;
      Hb.g.DumpData = ib, Hb.g.DumpDataAsync = kb, Hb.g.DumpFramebuffer = Tb
    }
  },
  57427: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Xb,
      f: () => Gb,
      i: () => Tb
    });
    var Yb = Qb(44671),
      Vb = Qb(57432),
      Hb = Qb(44185),
      Sb = Qb(57417),
      rb = Qb(44202),
      fb = Qb(57440),
      mb = Qb(44189);
    class Ab extends Sb.d {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(bb, Lb) {
        let Qb = arguments.length > 4 ? arguments[4] : void 0;
        const Yb = {
          size: "number" === typeof Lb ? Lb : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: Qb,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...Lb
        };
        super(bb, fb.f.FragmentUrl, {
          effectWrapper: "number" !== typeof Lb && Lb.effectWrapper ? void 0 : new fb.f(bb, Qb, Yb),
          ...Yb
        })
      }
      static _Parse(bb, Lb, Qb, Yb) {
        return rb.b.Parse((() => new Ab(bb.name, bb.options, Lb, bb.renderTargetSamplingMode, bb._engine, bb.reusable)), bb, Qb, Yb)
      }
    }(() => {
      var bb;
      let Lb, Qb = Sb.d,
        Yb = [];
      bb = class extends Qb {
        get face() {
          return this._effectWrapper.face
        }
        set face(bb) {
          this._effectWrapper.face = bb
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(bb, Lb) {
          let Qb = arguments.length > 4 ? arguments[4] : void 0;
          const Vb = {
            size: "number" === typeof Lb ? Lb : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Qb,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Lb
          };
          super(bb, fb.f.FragmentUrl, {
            effectWrapper: "number" !== typeof Lb && Lb.effectWrapper ? void 0 : new fb.c(bb, Qb, Vb),
            ...Vb
          }), (0, Hb.l)(this, Yb)
        }
        static _Parse(Lb, Qb, Yb, Vb) {
          return rb.b.Parse((() => new bb(Lb.name, Lb.options, Qb, Lb.renderTargetSamplingMode, Lb._engine, Lb.reusable)), Lb, Yb, Vb)
        }
      }, (() => {
        const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qb[Symbol.metadata] ?? null) : void 0;
        Lb = [(0, mb.E)()], (0, Hb.i)(bb, null, Lb, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: bb => "face" in bb,
            get: bb => bb.face
          },
          metadata: Vb
        }, null, Yb), Vb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Vb
        })
      })()
    })();
    var Fb = Qb(40659),
      wb = Qb(44260);

    function Xb(bb, Lb, Qb, Yb, Vb, Hb, rb, fb) {
      const mb = Lb.MG();
      return Lb.isReady = !1, Vb = Vb ?? Lb.samplingMode, Yb = Yb ?? Lb.type, Hb = Hb ?? Lb.format, rb = rb ?? Lb.width, fb = fb ?? Lb.height, -1 === Yb && (Yb = 0), new Promise((Ab => {
        const Fb = new Sb.d("postprocess", bb, null, null, 1, null, Vb, mb, !1, void 0, Yb, void 0, null, !1, Hb);
        Fb.externalTextureSamplerBinding = !0;
        const wb = mb.createRenderTargetTexture({
          width: rb,
          height: fb
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: Vb,
          type: Yb,
          format: Hb
        });
        Fb.onEffectCreatedObservable.addOnce((bb => {
          bb.executeWhenCompiled((() => {
            Fb.onApply = bb => {
              bb._bindTexture("textureSampler", Lb), bb.setFloat2("scale", 1, 1)
            }, Qb.postProcessManager.directRender([Fb], wb, !0), mb.restoreDefaultFramebuffer(), mb._releaseTexture(Lb), Fb && Fb.dispose(), wb._swapAndDie(Lb), Lb.type = Yb, Lb.format = 5, Lb.isReady = !0, Ab(Lb)
          }))
        }))
      }))
    }
    async function Gb(bb, Lb, Hb) {
      let rb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        fb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        mb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ab = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(bb) {
        if (bb.isReady()) return;
        if (bb.loadingError) throw new Error(bb.errorObject?.message || `Texture ${bb.name} errored while loading.`);
        const Lb = bb.onLoadObservable;
        if (Lb) return await new Promise((bb => Lb.addOnce((() => bb()))));
        const Qb = bb._texture?.onLoadedObservable;
        if (Qb) return await new Promise((bb => Qb.addOnce((() => bb()))));
        throw new Error(`Cannot determine readiness of texture ${bb.name}.`)
      }(bb);
      const wb = bb.getInternalTexture(),
        Xb = bb.is3D || !!wb?.is3D,
        {
          width: Gb,
          height: Tb
        } = bb.getSize(),
        kb = Lb ?? Gb,
        ib = Hb ?? Tb;
      if (mb || Xb || function(bb) {
          switch (bb) {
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
        }(bb.textureFormat) || kb !== Gb || ib !== Tb) {
        if (bb.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${mb?"RTT":"compression"} is not supported.`);
        return await async function(bb, Lb, Hb, rb, fb) {
          let mb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Ab = bb.N_(),
            Fb = Ab.MG(),
            wb = bb.getInternalTexture(),
            Xb = bb.is3D || !!wb?.is3D;
          let Gb;
          if (Fb.isWebGPU ? Xb ? await Qb.e(728).then((() => Qb(68224))) : bb.isCube ? await Qb.e(729).then((() => Qb(68230))) : await Qb.e(730).then((() => Qb(68233))) : Xb ? await Qb.e(725).then((() => Qb(68208))) : bb.isCube ? await Qb.e(726).then((() => Qb(68212))) : await Qb.e(727).then((() => Qb(68220))), Xb) Gb = new Sb.d("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: Yb.f.NEAREST_NEAREST_MIPNEAREST,
            engine: Fb,
            shaderLanguage: Fb.isWebGPU ? 1 : 0
          });
          else if (bb.isCube) {
            const bb = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            Gb = new Sb.d("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: Yb.f.NEAREST_NEAREST_MIPNEAREST,
              engine: Fb,
              defines: bb[rb],
              shaderLanguage: Fb.isWebGPU ? 1 : 0
            })
          } else Gb = new Sb.d("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: Yb.f.NEAREST_NEAREST_MIPNEAREST,
            engine: Fb,
            shaderLanguage: Fb.isWebGPU ? 1 : 0
          });
          await new Promise((bb => {
            Gb.onEffectCreatedObservable.addOnce((Lb => {
              Lb.executeWhenCompiled((() => {
                bb(0)
              }))
            }))
          }));
          const Tb = new Vb.b("temp", {
            width: Lb,
            height: Hb
          }, Ab, !1);
          Gb.onApply = function(Lb) {
            Lb.setTexture("textureSampler", bb), Lb.setFloat("lod", fb), Lb.setInt("gamma", bb.gammaSpace ? 1 : 0), Xb && Lb.setFloat("slice", mb)
          };
          try {
            if (Tb.renderTarget && wb) {
              const Qb = wb.samplingMode;
              0 !== fb ? bb.updateSamplingMode(Yb.f.NEAREST_NEAREST_MIPNEAREST) : bb.updateSamplingMode(Yb.f.NEAREST_NEAREST), Ab.postProcessManager.directRender([Gb], Tb.renderTarget, !0), bb.updateSamplingMode(Qb);
              const Vb = await Fb.readPixels(0, 0, Lb, Hb),
                Sb = new Uint8Array(Vb.buffer, Vb.byteOffset, Vb.byteLength);
              return Fb.unBindFramebuffer(Tb.renderTarget), Sb
            }
            throw Error("Render to texture failed.")
          } finally {
            Tb.dispose(), Gb.dispose()
          }
        }(bb, kb, ib, rb, fb, Ab)
      }
      let ab = await bb.readPixels(rb, fb);
      if (!ab) throw new Error(`Failed to read pixels from texture ${bb.name}.`);
      if (ab instanceof Float32Array) {
        const bb = new Uint8Array(ab.length);
        let Lb = ab.length;
        for (; Lb--;) {
          const Qb = ab[Lb];
          bb[Lb] = Math.round(255 * (0, Fb.Clamp)(Qb))
        }
        ab = bb
      }
      const lb = kb * ib,
        Nb = 4 * lb;
      if (ab.length !== Nb) {
        const bb = 0 === lb ? 0 : ab.length / lb;
        if (1 === bb || 2 === bb || 3 === bb) {
          const Lb = new Uint8Array(Nb);
          for (let Qb = 0, Yb = 0, Vb = 0; Qb < lb; Qb++, Vb += 4) {
            const Qb = ab[Yb++];
            if (1 === bb) {
              Lb[Vb] = Qb, Lb[Vb + 1] = Qb, Lb[Vb + 2] = Qb, Lb[Vb + 3] = 255;
              continue
            }
            const Hb = ab[Yb++];
            2 !== bb ? (Lb[Vb] = Qb, Lb[Vb + 1] = Hb, Lb[Vb + 2] = ab[Yb++], Lb[Vb + 3] = 255) : (Lb[Vb] = Qb, Lb[Vb + 1] = Hb, Lb[Vb + 2] = 0, Lb[Vb + 3] = 255)
          }
          return Lb
        }
      }
      return ab
    }
    const Tb = {
      CreateResizedCopy: function(bb, Lb, Qb) {
        let Hb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Sb = bb.N_(),
          rb = Sb.MG(),
          fb = new Vb.b("resized" + bb.name, {
            width: Lb,
            height: Qb
          }, Sb, !bb.noMipmap, !0, bb._texture.type, !1, bb.samplingMode, !1);
        fb.wrapU = bb.wrapU, fb.wrapV = bb.wrapV, fb.uOffset = bb.uOffset, fb.vOffset = bb.vOffset, fb.uScale = bb.uScale, fb.vScale = bb.vScale, fb.uAng = bb.uAng, fb.vAng = bb.vAng, fb.wAng = bb.wAng, fb.coordinatesIndex = bb.coordinatesIndex, fb.level = bb.level, fb.anisotropicFilteringLevel = bb.anisotropicFilteringLevel, fb._texture.isReady = !1, bb.wrapU = Yb.f.CLAMP_ADDRESSMODE, bb.wrapV = Yb.f.CLAMP_ADDRESSMODE;
        const mb = new Ab("pass", 1, null, Hb ? Yb.f.BILINEAR_SAMPLINGMODE : Yb.f.NEAREST_SAMPLINGMODE, rb, !1, 0);
        return mb.externalTextureSamplerBinding = !0, mb.onEffectCreatedObservable.addOnce((Lb => {
          Lb.executeWhenCompiled((() => {
            mb.onApply = function(Lb) {
              Lb.setTexture("textureSampler", bb)
            };
            const Lb = fb.renderTarget;
            Lb && (Sb.postProcessManager.directRender([mb], Lb), rb.unBindFramebuffer(Lb), fb.disposeFramebufferObjects(), mb.dispose(), fb.getInternalTexture().isReady = !0)
          }))
        })), fb
      },
      ApplyPostProcess: Xb,
      ToHalfFloat: wb.j,
      FromHalfFloat: wb.c,
      GetTextureDataAsync: Gb
    }
  },
  57417: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Gb
    });
    var Yb = Qb(44185),
      Vb = Qb(44306),
      Hb = Qb(40655),
      Sb = Qb(40628),
      rb = Qb(44023),
      fb = Qb(44189),
      mb = Qb(44202),
      Ab = Qb(40674),
      Fb = Qb(44085),
      wb = Qb(44115),
      Xb = Qb(57420);
    let Gb = (() => {
        var bb;
        let Lb, rb, Fb, Gb, Tb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb = [],
          pb = [],
          Mb = [],
          ob = [],
          jb = [],
          Ib = [],
          Eb = [],
          Ob = [],
          Bb = [],
          hb = [],
          tb = [],
          Cb = [],
          qb = [],
          ub = [],
          cb = [],
          yb = [],
          Wb = [],
          Db = [],
          Ub = [],
          Zb = [],
          nb = [],
          vb = [],
          Rb = [],
          db = [],
          bL = [],
          LL = [],
          QL = [],
          YL = [],
          VL = [];
        return bb = class {
          static get ForceGLSL() {
            return Xb.f.ForceGLSL
          }
          static set ForceGLSL(bb) {
            Xb.f.ForceGLSL = bb
          }
          static RegisterShaderCodeProcessing(bb, Lb) {
            Xb.f.RegisterShaderCodeProcessing(bb, Lb)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(bb) {
            this._effectWrapper.name = bb
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(bb) {
            this._effectWrapper.alphaMode = bb
          }
          get samples() {
            return this._samples
          }
          set samples(bb) {
            this._samples = Math.min(bb, this._engine.getCaps().maxMSAASamples), this._textures.forEach((bb => {
              bb.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(bb) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), bb && (this._onActivateObserver = this.onActivateObservable.add(bb))
          }
          set onSizeChanged(bb) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(bb)
          }
          set onApply(bb) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(bb)
          }
          set onBeforeRender(bb) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(bb)
          }
          set onAfterRender(bb) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(bb)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(bb) {
            this._forcedOutputTexture = bb
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.TQb
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.vYb(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Lb, Qb, rb, fb, mb, Ab) {
            let Fb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              wb = arguments.length > 7 ? arguments[7] : void 0,
              Gb = arguments.length > 8 ? arguments[8] : void 0,
              Tb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              ib = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              ab = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              lb = arguments.length > 12 ? arguments[12] : void 0,
              Nb = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              sb = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              xb = arguments.length > 15 ? arguments[15] : void 0,
              zb = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Yb.l)(this, Kb), null), this.uniqueId = (0, Yb.l)(this, pb, void 0), this.width = ((0, Yb.l)(this, Mb), (0, Yb.l)(this, ob, -1)), this.height = ((0, Yb.l)(this, jb), (0, Yb.l)(this, Ib, -1)), this.nodeMaterialSource = ((0, Yb.l)(this, Eb), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Yb.l)(this, Ob, void 0), this.clearColor = ((0, Yb.l)(this, Bb), (0, Yb.l)(this, hb, void 0)), this.autoClear = ((0, Yb.l)(this, tb), (0, Yb.l)(this, Cb, !0)), this.forceAutoClearInAlphaMode = ((0, Yb.l)(this, qb), (0, Yb.l)(this, ub, !1)), this.alphaConstants = ((0, Yb.l)(this, cb), (0, Yb.l)(this, yb, void 0)), this.animations = ((0, Yb.l)(this, Wb), []), this.enablePixelPerfectMode = (0, Yb.l)(this, Db, !1), this.forceFullscreenViewport = ((0, Yb.l)(this, Ub), (0, Yb.l)(this, Zb, !0)), this.inspectableCustomProperties = (0, Yb.l)(this, nb), this.scaleMode = (0, Yb.l)(this, vb, 1), this.alwaysForcePOT = ((0, Yb.l)(this, Rb), (0, Yb.l)(this, db, !1)), this._samples = ((0, Yb.l)(this, bL), (0, Yb.l)(this, LL, 1)), this.adaptScaleToCurrentViewport = ((0, Yb.l)(this, QL), (0, Yb.l)(this, YL, !1)), this.doNotSerialize = ((0, Yb.l)(this, VL), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Vb.f(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Sb.i(1, 1), this._texelSize = Sb.i.Zero(), this.onActivateObservable = new Hb.c, this.onSizeChangedObservable = new Hb.c, this.onApplyObservable = new Hb.c, this.onBeforeRenderObservable = new Hb.c, this.onAfterRenderObservable = new Hb.c, this.x_ = new Hb.c, kb();
            let Pb, gb = 1,
              Jb = null;
            if (rb && !Array.isArray(rb)) {
              const bb = rb;
              rb = bb.uniforms ?? null, fb = bb.samplers ?? null, gb = bb.size ?? 1, Ab = bb.camera ?? null, Fb = bb.samplingMode ?? 1, wb = bb.engine, Gb = bb.reusable, Tb = Array.isArray(bb.defines) ? bb.defines.join("\n") : bb.defines ?? null, ib = bb.textureType ?? 0, ab = bb.vertexUrl ?? "postprocess", lb = bb.indexParameters, Nb = bb.blockCompilation ?? !1, sb = bb.textureFormat ?? 5, xb = bb.shaderLanguage ?? 0, Jb = bb.uniformBuffers ?? null, zb = bb.extraInitializations, Pb = bb.effectWrapper
            } else mb && (gb = "number" === typeof mb ? mb : {
              width: mb.width,
              height: mb.height
            });
            if (this._useExistingThinPostProcess = !!Pb, this._effectWrapper = Pb ?? new Xb.f({
                name: Lb,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Qb,
                engine: wb || Ab?.N_().MG(),
                uniforms: rb,
                samplers: fb,
                uniformBuffers: Jb,
                defines: Tb,
                vertexUrl: ab,
                indexParameters: lb,
                blockCompilation: !0,
                shaderLanguage: xb,
                extraInitializations: void 0
              }), this.name = Lb, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Ab ? (this.TQb = Ab, this._scene = Ab.N_(), Ab.attachPostProcess(this), this._engine = this._scene.MG(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : wb && (this._engine = wb, this._engine.postProcesses.push(this)), this._options = gb, this.renderTargetSamplingMode = Fb || 1, this._reusable = Gb || !1, this._textureType = ib, this._textureFormat = sb, this._shaderLanguage = xb || 0, this._samplers = fb || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Qb, this._vertexUrl = ab, this._parameters = rb || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Jb || [], this._indexParameters = lb, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Lb = [];
              this._gatherImports(this._engine.isWebGPU && !bb.ForceGLSL, Lb), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(Nb, Tb, zb, Lb)
            }
          }
          _gatherImports() {
            let bb = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? bb.push(Promise.all([Qb.e(724).then((() => Qb(68189)))])) : bb.push(Promise.all([Qb.e(713).then((() => Qb(68036)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          MG() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(bb) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = bb, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Vb.f(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Yb = arguments.length > 3 ? arguments[3] : void 0,
              Vb = arguments.length > 4 ? arguments[4] : void 0,
              Hb = arguments.length > 5 ? arguments[5] : void 0,
              Sb = arguments.length > 6 ? arguments[6] : void 0,
              rb = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(bb, Lb) {
            let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Vb = 0; Vb < this._textureCache.length; Vb++)
              if (this._textureCache[Vb].texture.width === bb.width && this._textureCache[Vb].texture.height === bb.height && this._textureCache[Vb].postProcessChannel === Qb && this._textureCache[Vb].texture._generateDepthBuffer === Lb.generateDepthBuffer && this._textureCache[Vb].texture.samples === Lb.samples) return this._textureCache[Vb].texture;
            const Yb = this._engine.createRenderTargetTexture(bb, Lb);
            return this._textureCache.push({
              texture: Yb,
              postProcessChannel: Qb,
              lastUsedRenderId: -1
            }), Yb
          }
          _flushTextureCache() {
            const bb = this._renderId;
            for (let Lb = this._textureCache.length - 1; Lb >= 0; Lb--)
              if (bb - this._textureCache[Lb].lastUsedRenderId > 100) {
                let bb = !1;
                for (let Qb = 0; Qb < this._textures.length; Qb++)
                  if (this._textures.data[Qb] === this._textureCache[Lb].texture) {
                    bb = !0;
                    break
                  } bb || (this._textureCache[Lb].texture.dispose(), this._textureCache.splice(Lb, 1))
              }
          }
          resize(bb, Lb) {
            let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = bb, this.height = Lb;
            let Hb = null;
            if (Qb)
              for (let fb = 0; fb < Qb._postProcesses.length; fb++)
                if (null !== Qb._postProcesses[fb]) {
                  Hb = Qb._postProcesses[fb];
                  break
                } const Sb = {
                width: this.width,
                height: this.height
              },
              rb = {
                generateMipMaps: Yb,
                generateDepthBuffer: Vb || Hb === this,
                generateStencilBuffer: (Vb || Hb === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Sb, rb, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Sb, rb, 1)), this._texelSize.vYb(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let bb;
            if (this._shareOutputWithPostProcess) bb = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) bb = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Lb;
              bb = this.inputTexture;
              for (let Qb = 0; Qb < this._textureCache.length; Qb++)
                if (this._textureCache[Qb].texture === bb) {
                  Lb = this._textureCache[Qb];
                  break
                } Lb && (Lb.lastUsedRenderId = this._renderId)
            }
            return bb
          }
          activate(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Qb = arguments.length > 2 ? arguments[2] : void 0;
            const Yb = null === bb || void 0 !== bb.cameraRigMode ? bb || this.TQb : null,
              Vb = Yb?.N_() ?? bb,
              Hb = Vb.MG(),
              Sb = Hb.getCaps().maxTextureSize,
              rb = (Lb ? Lb.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              fb = (Lb ? Lb.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let mb = this._options.width || rb,
              Ab = this._options.height || fb;
            const Fb = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Xb = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const bb = Hb.currentViewport;
                bb && (mb *= bb.width, Ab *= bb.height)
              }(Fb || this.alwaysForcePOT) && (this._options.width || (mb = Hb.needPOTTextures ? (0, wb.g)(mb, Sb, this.scaleMode) : mb), this._options.height || (Ab = Hb.needPOTTextures ? (0, wb.g)(Ab, Sb, this.scaleMode) : Ab)), this.width === mb && this.height === Ab && (Xb = this._getTarget()) || this.resize(mb, Ab, Yb, Fb, Qb), this._textures.forEach((bb => {
                bb.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(bb, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Xb || (Xb = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.vYb(rb / mb, fb / Ab), this._engine.bindFramebuffer(Xb, 0, rb, fb, this.forceFullscreenViewport)) : (this._scaleRatio.vYb(1, 1), this._engine.bindFramebuffer(Xb, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Yb), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Vb.clearColor, Vb._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Xb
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
            let bb;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.MG().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), bb = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", bb?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let bb = this._textureCache.length - 1; bb >= 0; bb--) this._textureCache[bb].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(bb) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = bb.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(bb) {
            let Lb;
            if (bb = bb || this.TQb, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Lb = this._parentContainer.postProcesses.indexOf(this), Lb > -1 && this._parentContainer.postProcesses.splice(Lb, 1), this._parentContainer = null), Lb = this._engine.postProcesses.indexOf(this), -1 !== Lb && this._engine.postProcesses.splice(Lb, 1), this.x_.notifyObservers(), bb) {
              if (bb.detachPostProcess(this), Lb = bb._postProcesses.indexOf(this), 0 === Lb && bb._postProcesses.length > 0) {
                const bb = this.TQb._getFirstPostProcess();
                bb && bb.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const bb = mb.b.Serialize(this),
              Lb = this.getCamera() || this._scene && this._scene.activeCamera;
            return bb.customType = "BABYLON." + this.getClassName(), bb.cameraId = Lb ? Lb.id : null, bb.reusable = this._reusable, bb.textureType = this._textureType, bb.fragmentUrl = this._fragmentUrl, bb.parameters = this._parameters, bb.samplers = this._samplers, bb.uniformBuffers = this._uniformBuffers, bb.options = this._options, bb.defines = this._postProcessDefines, bb.textureFormat = this._textureFormat, bb.vertexUrl = this._vertexUrl, bb.indexParameters = this._indexParameters, bb
          }
          clone() {
            const Lb = this.serialize();
            Lb._engine = this._engine, Lb.cameraId = null;
            const Qb = bb.Parse(Lb, this._scene, "");
            return Qb ? (Qb.onActivateObservable = this.onActivateObservable.clone(), Qb.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Qb.onApplyObservable = this.onApplyObservable.clone(), Qb.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Qb.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Qb._prePassEffectConfiguration = this._prePassEffectConfiguration, Qb) : null
          }
          static Parse(bb, Lb, Qb) {
            const Yb = (0, Ab.c)(bb.customType);
            if (!Yb || !Yb._Parse) return null;
            const Vb = Lb ? Lb.getCameraById(bb.cameraId) : null;
            return Yb._Parse(bb, Vb, Lb, Qb)
          }
          static _Parse(Lb, Qb, Yb, Vb) {
            return mb.b.Parse((() => new bb(Lb.name, Lb.fragmentUrl, Lb.parameters, Lb.samplers, Lb.options, Qb, Lb.renderTargetSamplingMode, Lb._engine, Lb.reusable, Lb.defines, Lb.textureType, Lb.vertexUrl, Lb.indexParameters, !1, Lb.textureFormat)), Lb, Yb, Vb)
          }
        }, (() => {
          const Qb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Lb = [(0, fb.E)()], rb = [(0, fb.E)()], Fb = [(0, fb.E)()], Gb = [(0, fb.E)()], Tb = [(0, fb.E)()], ib = [(0, fb.m)()], ab = [(0, fb.E)()], lb = [(0, fb.E)()], Nb = [(0, fb.E)()], sb = [(0, fb.E)()], xb = [(0, fb.E)()], zb = [(0, fb.E)()], Pb = [(0, fb.E)()], gb = [(0, fb.E)()], Jb = [(0, fb.E)("samples")], eb = [(0, fb.E)()], (0, Yb.i)(bb, null, rb, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: bb => "name" in bb,
              get: bb => bb.name
            },
            metadata: Qb
          }, null, Kb), (0, Yb.i)(bb, null, Nb, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: bb => "alphaMode" in bb,
              get: bb => bb.alphaMode
            },
            metadata: Qb
          }, null, Kb), (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: bb => "uniqueId" in bb,
              get: bb => bb.uniqueId,
              set: (bb, Lb) => {
                bb.uniqueId = Lb
              }
            },
            metadata: Qb
          }, pb, Mb), (0, Yb.i)(null, null, Fb, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: bb => "width" in bb,
              get: bb => bb.width,
              set: (bb, Lb) => {
                bb.width = Lb
              }
            },
            metadata: Qb
          }, ob, jb), (0, Yb.i)(null, null, Gb, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: bb => "height" in bb,
              get: bb => bb.height,
              set: (bb, Lb) => {
                bb.height = Lb
              }
            },
            metadata: Qb
          }, Ib, Eb), (0, Yb.i)(null, null, Tb, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: bb => "renderTargetSamplingMode" in bb,
              get: bb => bb.renderTargetSamplingMode,
              set: (bb, Lb) => {
                bb.renderTargetSamplingMode = Lb
              }
            },
            metadata: Qb
          }, Ob, Bb), (0, Yb.i)(null, null, ib, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "clearColor" in bb,
              get: bb => bb.clearColor,
              set: (bb, Lb) => {
                bb.clearColor = Lb
              }
            },
            metadata: Qb
          }, hb, tb), (0, Yb.i)(null, null, ab, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: bb => "autoClear" in bb,
              get: bb => bb.autoClear,
              set: (bb, Lb) => {
                bb.autoClear = Lb
              }
            },
            metadata: Qb
          }, Cb, qb), (0, Yb.i)(null, null, lb, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: bb => "forceAutoClearInAlphaMode" in bb,
              get: bb => bb.forceAutoClearInAlphaMode,
              set: (bb, Lb) => {
                bb.forceAutoClearInAlphaMode = Lb
              }
            },
            metadata: Qb
          }, ub, cb), (0, Yb.i)(null, null, sb, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: bb => "alphaConstants" in bb,
              get: bb => bb.alphaConstants,
              set: (bb, Lb) => {
                bb.alphaConstants = Lb
              }
            },
            metadata: Qb
          }, yb, Wb), (0, Yb.i)(null, null, xb, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: bb => "enablePixelPerfectMode" in bb,
              get: bb => bb.enablePixelPerfectMode,
              set: (bb, Lb) => {
                bb.enablePixelPerfectMode = Lb
              }
            },
            metadata: Qb
          }, Db, Ub), (0, Yb.i)(null, null, zb, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: bb => "forceFullscreenViewport" in bb,
              get: bb => bb.forceFullscreenViewport,
              set: (bb, Lb) => {
                bb.forceFullscreenViewport = Lb
              }
            },
            metadata: Qb
          }, Zb, nb), (0, Yb.i)(null, null, Pb, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: bb => "scaleMode" in bb,
              get: bb => bb.scaleMode,
              set: (bb, Lb) => {
                bb.scaleMode = Lb
              }
            },
            metadata: Qb
          }, vb, Rb), (0, Yb.i)(null, null, gb, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: bb => "alwaysForcePOT" in bb,
              get: bb => bb.alwaysForcePOT,
              set: (bb, Lb) => {
                bb.alwaysForcePOT = Lb
              }
            },
            metadata: Qb
          }, db, bL), (0, Yb.i)(null, null, Jb, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: bb => "_samples" in bb,
              get: bb => bb._samples,
              set: (bb, Lb) => {
                bb._samples = Lb
              }
            },
            metadata: Qb
          }, LL, QL), (0, Yb.i)(null, null, eb, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: bb => "adaptScaleToCurrentViewport" in bb,
              get: bb => bb.adaptScaleToCurrentViewport,
              set: (bb, Lb) => {
                bb.adaptScaleToCurrentViewport = Lb
              }
            },
            metadata: Qb
          }, YL, VL), Qb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qb
          })
        })(), bb
      })(),
      Tb = !1;

    function kb() {
      Tb || (Tb = !0, Fb.e.prototype.setTextureFromPostProcess = function(bb, Lb, Qb) {
        let Yb = null;
        Lb && (Lb._forcedOutputTexture ? Yb = Lb._forcedOutputTexture : Lb._textures.data[Lb._currentRenderTextureInd] && (Yb = Lb._textures.data[Lb._currentRenderTextureInd])), this._bindTexture(bb, Yb?.texture ?? null, Qb)
      }, Fb.e.prototype.setTextureFromPostProcessOutput = function(bb, Lb, Qb) {
        this._bindTexture(bb, Lb?._outputTexture?.texture ?? null, Qb)
      }, rb.b.prototype.setTextureFromPostProcess = function(bb, Lb) {
        this._engine.setTextureFromPostProcess(this._samplers[bb], Lb, bb)
      }, rb.b.prototype.setTextureFromPostProcessOutput = function(bb, Lb) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[bb], Lb, bb)
      }, (0, Ab.e)("BABYLON.PostProcess", Gb))
    }
  },
  57440: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      f: () => Hb
    });
    var Yb = Qb(57420),
      Vb = Qb(40647);
    class Hb extends Yb.f {
      _gatherImports(bb, Lb) {
        bb ? (this._webGPUReady = !0, Lb.push(Promise.all([Qb.e(731).then((() => Qb(68235)))]))) : Lb.push(Promise.all([Qb.e(732).then((() => Qb(68241)))])), super._gatherImports(bb, Lb)
      }
      constructor(bb) {
        let Lb = arguments.length > 2 ? arguments[2] : void 0;
        const Qb = {
          name: bb,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Vb.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Hb.FragmentUrl,
          ...Lb
        };
        Qb.engine || (Qb.engine = Vb.e.LastCreatedEngine), super(Qb)
      }
    }
    Hb.FragmentUrl = "pass";
    class Sb extends Yb.f {
      _gatherImports(bb, Lb) {
        bb ? (this._webGPUReady = !0, Lb.push(Promise.all([Qb.e(733).then((() => Qb(68243)))]))) : Lb.push(Promise.all([Qb.e(734).then((() => Qb(68248)))])), super._gatherImports(bb, Lb)
      }
      constructor(bb) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: bb,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Vb.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Sb.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(bb) {
        if (!(bb < 0 || bb > 5)) switch (this._face = bb, this._face) {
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
    Sb.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);