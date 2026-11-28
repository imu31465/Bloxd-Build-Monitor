export const id = 630;
export const ids = [630];
export const modules = {
  54209: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => rt
    });
    var dt = bt(38578),
      qt = bt(38548),
      Kt = bt(42298),
      Wt = bt(41957),
      Dt = bt(41754),
      Qt = bt(40187),
      Ct = bt(41940),
      Jt = bt(41972),
      Vt = bt(38561),
      pt = bt(41713),
      It = bt(41921),
      Tt = bt(42014);
    class nt {
      get renderList() {
        return this._renderList
      }
      set renderList(tt) {
        this._renderList !== tt && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), tt && (this._unObserveRenderList = (0, Vt.k)(tt, this._renderListHasChanged)), this._renderList = tt)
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
              const jt = this._renderPassIds[tt];
              this._engine._renderPassNames[jt] = `${this._name}#${tt}`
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
      setMaterialForRendering(tt, jt) {
        let bt;
        bt = Array.isArray(tt) ? tt : [tt];
        for (let dt = 0; dt < bt.length; ++dt)
          for (let tt = 0; tt < this.options.numPasses; ++tt) {
            let qt = bt[dt];
            bt[dt].Xx && (qt = bt[dt].VWt), qt.setMaterialForRenderPass(this._renderPassIds[tt], void 0 !== jt ? Array.isArray(jt) ? jt[tt] : jt : void 0)
          }
      }
      _freezeActiveMeshes(tt) {
        this._freezeActiveMeshesCancel = (0, pt.g)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, tt)
            for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((tt, jt) => {
          this._freezeActiveMeshesCancel = null, jt ? (Qt.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), tt && Qt.d.Error(tt)) : (Qt.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), tt && (Qt.d.Error(tt), tt.stack && Qt.d.Error(tt.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._unFreeze();
        this._isFrozen = !1
      }
      constructor(tt, jt, bt) {
        this._unObserveRenderList = null, this._renderListHasChanged = (tt, jt) => {
          const bt = this._renderList ? this._renderList.length : 0;
          if (0 === jt && bt > 0 || 0 === bt)
            for (const dt of this._scene.meshes) dt._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new dt.d, this.onAfterRenderObservable = new dt.d, this.onBeforeRenderingManagerRenderObservable = new dt.d, this.onAfterRenderingManagerRenderObservable = new dt.d, this.onInitRenderingObservable = new dt.d, this.onFinishRenderingObservable = new dt.d, this.onFastPathRenderObservable = new dt.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new It.g(256), this._activeBoundingBoxes = new It.g(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = tt, this._scene = jt, this._engine = this._scene.HI(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...bt
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Jt.b(jt), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const tt of this._scene.lights) tt.getTypeID() === Tt.b.LIGHTTYPEID_CLUSTERED_CONTAINER && tt.isSupported && tt._updateBatches(this.activeCamera).render()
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
      _createSceneUBO(tt, jt) {
        const bt = this._scene.HI(),
          dt = new Ct.d(bt, void 0, jt, tt, void 0, !1);
        return dt.addUniform("viewProjection", 16), jt && dt.addUniform("viewProjectionR", 16), dt.addUniform("view", 16), dt.addUniform("projection", 16), dt.addUniform("vEyePosition", 4), dt.addUniform("inverseProjection", 16), dt
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const tt = this._engine._currentRenderTarget,
          jt = !(!tt || !tt.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const tt = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${tt} for ${this.name}`, jt)), this._sceneUBOIsMultiview.push(jt)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== jt && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, jt), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = jt);
        const bt = this._sceneUBOs[this._currentSceneUBOIndex++];
        return bt.unbindEffect(), bt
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
      isReadyForRendering(tt, jt) {
        this.prepareRenderList(), this.initRender(tt, jt);
        const bt = this._checkReadiness();
        return this.finishRender(), bt
      }
      prepareRenderList() {
        const tt = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let jt = 0; jt < this._waitingRenderList.length; jt++) {
              const bt = this._waitingRenderList[jt],
                dt = tt.getMeshById(bt);
              dt && this.renderList.push(dt)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const tt = this._scene.meshes;
          for (let jt = 0; jt < tt.length; jt++) {
            const bt = tt[jt];
            this.renderListPredicate(bt) && this.renderList.push(bt)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(tt, jt) {
        const bt = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), bt && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(bt.getViewMatrix(), bt.getProjectionMatrix(!0)), this._scene._activeCamera = bt, this._engine.setViewport(bt.rigParent ? bt.rigParent.viewport : bt.viewport, tt, jt)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const tt = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (tt.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), tt._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== tt.activeCamera && tt.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), tt.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[tt], this.onBeforeRenderObservable.notifyObservers(tt);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(tt);
        else {
          const jt = this._prepareRenderingManager(tt),
            bt = this._scene.getOutlineRenderer?.(),
            dt = bt?.enabled;
          bt && (bt.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(tt), this._renderingManager.render(this.customRenderFunction, jt, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(tt), bt && (bt.enabled = dt)
        }
        jt || this.onAfterRenderObservable.notifyObservers(tt), this._engine.currentRenderPassId = bt
      }
      _checkReadiness() {
        const tt = this._scene,
          jt = this._engine.currentRenderPassId;
        let bt = !0;
        tt.getViewMatrix() || tt.updateTransformMatrix();
        const dt = this.options.numPasses;
        for (let qt = 0; qt < dt && bt; qt++) {
          const jt = this.renderList ? this.renderList : tt.frameGraph ? tt.meshes : tt.getActiveMeshes().data,
            Kt = this.renderList || tt.frameGraph ? jt.length : tt.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[qt], this.onBeforeRenderObservable.notifyObservers(qt);
          let Wt = null,
            Dt = Kt;
          this.getCustomRenderList && (Wt = this.getCustomRenderList(qt, jt, Kt), Wt && (Dt = Wt.length)), Wt || (Wt = jt), this.options.doNotChangeAspectRatio || tt.updateTransformMatrix(!0);
          for (let tt = 0; tt < Dt && bt; ++tt) {
            const jt = Wt[tt];
            if (!jt.isEnabled() || jt.isBlocked || !jt.isVisible || !jt.kN) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(jt, this.refreshRate, !0)) {
                bt = !1;
                continue
              }
            } else if (!jt.isReady(!0)) {
              bt = !1;
              continue
            }
            let dt = jt._edgesRenderer,
              qt = jt.hasThinInstances;
            if (jt.Xx) {
              const tt = jt.VWt;
              tt.edgesShareWithInstances && tt._edgesRenderer?.isEnabled && (dt = tt._edgesRenderer, qt = !0)
            } else jt.JWt && jt.edgesShareWithInstances && (qt = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && dt?.isEnabled && (dt.isReady(qt) || (bt = !1))
          }
          if (this.renderParticles && tt.particlesEnabled) {
            const jt = this.particleSystemList || tt.Dv;
            for (const tt of jt) tt.isReady() || (bt = !1)
          }
          if (this.renderSprites && tt.spritesEnabled) {
            const jt = this.spriteManagerList || tt.spriteManagers;
            if (jt)
              for (const dt of jt) tt.activeCamera && 0 === (dt.layerMask & tt.activeCamera.layerMask) || dt.isReady && !dt.isReady() && (bt = !1)
          }
          this.onAfterRenderObservable.notifyObservers(qt), dt > 1 && (tt.incrementRenderId(), tt.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = jt, bt
      }
      _prepareRenderingManager() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = this._scene;
        let dt, qt, Kt = null;
        const Wt = this.renderList ? this.renderList : bt.frameGraph ? bt.meshes : bt.getActiveMeshes().data,
          Dt = this.renderList || bt.frameGraph ? Wt.length : bt.getActiveMeshes().length;
        if (this.getCustomRenderList && (Kt = this.getCustomRenderList(tt, Wt, Dt)), Kt) dt = Kt.length, qt = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !jt && !this._engine.isWebGPU) return Wt;
          this._defaultRenderListPrepared = !0, Kt = Wt, dt = Dt, qt = !this.renderList || this.forceLayerMaskCheck
        }
        const Qt = bt.activeCamera,
          Ct = this.cameraForLOD ?? Qt,
          Jt = bt.getBoundingBoxRenderer?.();
        if (bt._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Jt) {
            Jt.reset();
            for (let tt = 0; tt < this._activeBoundingBoxes.length; tt++) {
              const jt = this._activeBoundingBoxes.data[tt];
              Jt.renderList.push(jt)
            }
          }
          return Kt
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Jt && Jt.reset(), this.renderMeshes) {
          const tt = bt.getRenderId(),
            jt = bt.getFrameId();
          for (let Wt = 0; Wt < dt; Wt++) {
            const dt = Kt[Wt];
            if (dt && !dt.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(dt, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!dt.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Kt, Wt;
              if (Ct) {
                const tt = dt._internalAbstractMeshDataInfo._currentLOD.get(Ct);
                tt && tt[1] === jt ? Kt = tt[0] : (Kt = bt.customLODSelector ? bt.customLODSelector(dt, Ct) : dt.getLOD(Ct), tt ? (tt[0] = Kt, tt[1] = jt) : dt._internalAbstractMeshDataInfo._currentLOD.set(Ct, [Kt, jt]))
              } else Kt = dt;
              if (!Kt) continue;
              if (Kt !== dt && 0 !== Kt.billboardMode && Kt.computeWorldMatrix(), Kt._preActivateForIntermediateRendering(tt), Wt = !(!qt || !Qt) && 0 === (dt.layerMask & Qt.layerMask), dt.isEnabled() && dt.isVisible && dt.kN && !Wt) {
                if (this._activeMeshes.push(dt), Kt._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Kt !== dt && Kt._activate(tt, !0), this.enableBoundingBoxRendering && Jt && Jt._preActiveMesh(dt), dt._activate(tt, !0) && dt.kN.length) {
                  dt.Xx ? dt._internalAbstractMeshDataInfo._actAsRegularMesh && (Kt = dt) : Kt._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Kt._internalAbstractMeshDataInfo._isActiveIntermediate = !0, bt._prepareSkeleton(Kt);
                  for (let tt = 0; tt < Kt.kN.length; tt++) {
                    const jt = Kt.kN[tt];
                    this.enableBoundingBoxRendering && Jt && Jt._evaluateSubMesh(dt, jt), this._renderingManager.dispatch(jt, Kt)
                  }
                }
                dt._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Jt && jt)
          for (let Vt = 0; Vt < Jt.renderList.length; Vt++) {
            const tt = Jt.renderList.data[Vt];
            this._activeBoundingBoxes.push(tt)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const tt = this.particleSystemList || bt.Dv;
          for (let jt = 0; jt < tt.length; jt++) {
            const bt = tt[jt],
              dt = bt.emitter;
            bt.isStarted() && dt && (!dt.position || dt.isEnabled()) && this._renderingManager.dispatchParticles(bt)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Kt
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(tt, jt, bt, dt)
      }
      setRenderingAutoClearDepthStencil(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(tt, jt, bt, dt), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const tt = new nt(this.name, this._scene, this.options);
        return this.renderList && (tt.renderList = this.renderList.slice(0)), tt
      }
      dispose() {
        const tt = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          jt = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let bt = 0; bt < jt; bt++) {
          const jt = tt[bt];
          jt && void 0 !== jt.getMaterialForRenderPass(this.renderPassId) && jt.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const bt of this._sceneUBOs) bt.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === nt.REFRESHRATE_RENDER_ONCE && (this.refreshRate = nt.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    nt.REFRESHRATE_RENDER_ONCE = 0, nt.REFRESHRATE_RENDER_ONEVERYFRAME = 1, nt.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var ot = bt(41707);
    class rt extends Kt.g {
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
      setMaterialForRendering(tt, jt) {
        this._objectRenderer.setMaterialForRendering(tt, jt)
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
        const jt = this.Hx();
        jt && jt.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(tt, jt, bt) {
        let Wt, Dt, Ct = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Jt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Vt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          pt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          It = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Kt.g.TRILINEAR_SAMPLINGMODE,
          Tt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          ot = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          rt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          it = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Rt = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          zt = arguments.length > 13 ? arguments[13] : void 0,
          lt = arguments.length > 14 ? arguments[14] : void 0,
          Bt = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Yt = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Nt = !0,
          vt = !1;
        if ("object" === typeof Ct) {
          const tt = Ct;
          Ct = !!tt.generateMipMaps, Jt = tt.doNotChangeAspectRatio ?? !0, Vt = tt.type ?? 0, pt = !!tt.isCube, It = tt.samplingMode ?? Kt.g.TRILINEAR_SAMPLINGMODE, Tt = tt.generateDepthBuffer ?? !0, ot = !!tt.generateStencilBuffer, rt = !!tt.isMulti, it = tt.format ?? 5, Rt = !!tt.delayAllocation, zt = tt.samples, lt = tt.creationFlags, Bt = !!tt.noColorAttachment, Yt = !!tt.useSRGBBuffer, Wt = tt.colorAttachment, Nt = tt.gammaSpace ?? Nt, Dt = tt.existingObjectRenderer, vt = !!tt.enableClusteredLights
        }
        if (super(null, bt, !Ct, void 0, It, void 0, void 0, void 0, void 0, it), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new dt.d, this.onAfterUnbindObservable = new dt.d, this.onClearObservable = new dt.d, this.onResizeObservable = new dt.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = qt.o.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(bt = this.Hx())) return;
        const Ot = this.Hx().HI();
        this._gammaSpace = Nt, this._coordinatesMode = Kt.g.PROJECTION_MODE, this.name = tt, this.isRenderTarget = !0, this._initialSizeParameter = jt, this._dontDisposeObjectRenderer = !!Dt, this._processSizeParameter(jt), this._objectRenderer = Dt ?? new nt(tt, bt, {
          numPasses: pt ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Jt,
          enableClusteredLights: vt
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const tt = this._scene;
          if (!this._disableEngineStages)
            for (const jt of tt._beforeRenderTargetClearStage) jt.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Ot) : this.skipInitialClear || Ot.clear(this.clearColor ?? tt.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || tt.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const jt of tt._beforeRenderTargetDrawStage) jt.action(this, this._currentFaceIndex, this._currentLayer);
          Ot._debugPushGroup && Ot._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Ot._debugPopGroup && Ot._debugPopGroup(), !this._disableEngineStages)
            for (const jt of this._scene._afterRenderTargetDrawStage) jt.action(this, this._currentFaceIndex, this._currentLayer);
          const tt = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const jt of this._scene._afterRenderTargetPostProcessStage) jt.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = tt), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Ot) : Qt.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Ot) : this.skipInitialClear || Ot.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Ot.onResizeObservable.add((() => {})), this._generateMipMaps = !!Ct, this._doNotChangeAspectRatio = Jt, rt || (this._renderTargetOptions = {
          generateMipMaps: Ct,
          type: Vt,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Tt,
          generateStencilBuffer: ot,
          samples: zt,
          creationFlags: lt,
          noColorAttachment: Bt,
          useSRGBBuffer: Yt,
          colorAttachment: Wt,
          label: this.name
        }, this.samplingMode === Kt.g.NEAREST_SAMPLINGMODE && (this.wrapU = Kt.g.CLAMP_ADDRESSMODE, this.wrapV = Kt.g.CLAMP_ADDRESSMODE), Rt || (pt ? (this._renderTarget = bt.HI().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Kt.g.INVCUBIC_MODE, this._textureMatrix = qt.c.Identity()) : this._renderTarget = bt.HI().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== zt && (this.samples = zt)))
      }
      createDepthStencilTexture() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Kt = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(tt, jt, bt, dt, qt, Kt)
      }
      _processSizeParameter(tt) {
        if (tt.ratio) {
          this._sizeRatio = tt.ratio;
          const jt = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(jt.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(jt.getRenderHeight(), this._sizeRatio)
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
          const tt = this.Hx();
          if (!tt) return;
          this._postProcessManager = new Wt.d(tt), this._postProcesses = new Array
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
        const jt = this._postProcesses.indexOf(tt); - 1 !== jt && (this._postProcesses.splice(jt, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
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
        const jt = this._size.depth;
        return jt || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(tt) {
        const jt = Math.max(1, this.getRenderSize() * tt);
        this.resize(jt)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(tt) {
        const jt = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const bt = this.Hx();
        bt && (this._processSizeParameter(tt), this._renderTarget = jt ? bt.HI().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : bt.HI().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(tt, jt)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => bt(54222))).then((tt => this._dumpTools = tt))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const tt = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), tt
      }
      _render() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = this.Hx();
        if (!bt) return;
        void 0 !== this.useCameraPostProcesses && (tt = this.useCameraPostProcesses);
        const dt = bt.HI();
        if (dt._debugPushGroup && dt._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let qt = 0; qt < 6; qt++) this._renderToTarget(qt, tt, jt), bt.incrementRenderId(), bt.resetCachedMaterial();
          else this._renderToTarget(0, tt, jt);
        else
          for (let qt = 0; qt < this.getRenderLayers(); qt++) this._renderToTarget(0, tt, jt, qt), bt.incrementRenderId(), bt.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), dt._debugPopGroup && dt._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(tt, jt) {
        const bt = tt * jt,
          dt = (0, Dt.p)(bt + 16384 / (128 + bt));
        return Math.min((0, Dt.b)(tt), dt)
      }
      _bindFrameBuffer() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bt = this.Hx();
        if (!bt) return;
        const dt = bt.HI();
        this._renderTarget && dt.bindFramebuffer(this._renderTarget, this.isCube ? tt : void 0, void 0, void 0, this.ignoreCameraViewport, 0, jt)
      }
      _unbindFrameBuffer(tt, jt) {
        this._renderTarget && tt.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(jt)
        }))
      }
      _prepareFrame(tt, jt, bt, dt) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(jt, bt) : dt && tt.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(jt, bt)
      }
      _renderToTarget(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const qt = this.Hx();
        if (!qt) return;
        const Kt = qt.HI();
        this._currentFaceIndex = tt, this._currentLayer = dt, this._currentUseCameraPostProcess = jt, this._currentDumpForDebug = bt, this._prepareFrame(qt, tt, dt, jt), this._objectRenderer.render(tt + dt, !0), this._unbindFrameBuffer(Kt, tt), this._texture && this.isCube && 5 === tt && Kt.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(tt, jt, bt, dt)
      }
      setRenderingAutoClearDepthStencil(tt, jt) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(tt, jt)
      }
      clone() {
        const tt = this.getSize(),
          jt = new rt(this.name, tt, this.Hx(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return jt.hasAlpha = this.hasAlpha, jt.level = this.level, jt.coordinatesMode = this.coordinatesMode, this.renderList && (jt.renderList = this.renderList.slice(0)), jt
      }
      serialize() {
        if (!this.name) return null;
        const tt = super.serialize();
        if (tt.renderTargetSize = this.getRenderSize(), tt.renderList = [], this.renderList)
          for (let jt = 0; jt < this.renderList.length; jt++) tt.renderList.push(this.renderList[jt].id);
        return tt
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.Hx().HI().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const tt = this.Hx();
        if (!tt) return;
        let jt = tt.customRenderTargets.indexOf(this);
        jt >= 0 && tt.customRenderTargets.splice(jt, 1);
        for (const bt of tt.cameras) jt = bt.customRenderTargets.indexOf(this), jt >= 0 && bt.customRenderTargets.splice(jt, 1);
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
    rt.REFRESHRATE_RENDER_ONCE = nt.REFRESHRATE_RENDER_ONCE, rt.REFRESHRATE_RENDER_ONEVERYFRAME = nt.REFRESHRATE_RENDER_ONEVERYFRAME, rt.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = nt.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(rt.prototype, "noPrePassRenderer") || Object.defineProperty(rt.prototype, "noPrePassRenderer", (0, ot.f)("RenderTargetTexture", "noPrePassRenderer"))
  },
  54194: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Ct,
      g: () => Jt
    });
    var dt = bt(41955),
      qt = bt(39612),
      Kt = bt(38578),
      Wt = bt(41670),
      Dt = bt(42131);
    const Qt = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Ct {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qt;
        this._fullscreenViewport = new qt.e(0, 0, 1, 1);
        const bt = jt.positions ?? Qt.positions,
          Kt = jt.indices ?? Qt.indices;
        this.engine = tt, this._vertexBuffers = {
          [dt.m.PositionKind]: new dt.m(tt, bt, dt.m.PositionKind, !1, !1, 2)
        }, this._indexBuffer = tt.createIndexBuffer(Kt), this._indexBufferLength = Kt.length, this._onContextRestoredObserver = tt.MI.add((() => {
          this._indexBuffer = tt.createIndexBuffer(Kt);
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = jt, this.engine.stencilState.stencilTest = bt, this.engine.enableEffect(tt.drawWrapper), this.bindBuffers(tt.effect), tt.onApplyObservable.notifyObservers({})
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!tt.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const bt = null === jt ? null : this._isRenderTargetTexture(jt) ? jt.renderTarget : jt;
        bt && this.engine.bindFramebuffer(bt), this.applyEffectWrapper(tt), this.draw(), bt && this.engine.unBindFramebuffer(bt), this.restoreStates()
      }
      dispose() {
        const tt = this._vertexBuffers[dt.m.PositionKind];
        tt && (tt.dispose(), delete this._vertexBuffers[dt.m.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.MI.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Jt {
      static RegisterShaderCodeProcessing(tt, jt) {
        jt ? Jt._CustomShaderCodeProcessing[tt ?? ""] = jt : delete Jt._CustomShaderCodeProcessing[tt ?? ""]
      }
      static _GetShaderCodeProcessing(tt) {
        return Jt._CustomShaderCodeProcessing[tt] ?? Jt._CustomShaderCodeProcessing[""]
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
        this.alphaMode = 0, this.onEffectCreatedObservable = new Kt.d(void 0, !0), this.onApplyObservable = new Kt.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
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
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.MI.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Dt.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const jt = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, jt, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          dt = arguments.length > 2 ? arguments[2] : void 0,
          qt = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, qt && this._importPromises.push(...qt);
        const Kt = this.options.engine.isWebGPU && !Jt.ForceGLSL;
        this._gatherImports(Kt, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Kt && this._webGPUReady ? bt.e(682).then((() => bt(64793))) : bt.e(672).then((() => bt(64671)))), void 0 !== dt && dt(Kt, this._importPromises), Kt && this._webGPUReady && (this.options.shaderLanguage = 1), tt || this.updateEffect(jt)
      }
      updateEffect() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dt = arguments.length > 3 ? arguments[3] : void 0,
          qt = arguments.length > 4 ? arguments[4] : void 0,
          Kt = arguments.length > 5 ? arguments[5] : void 0,
          Dt = arguments.length > 6 ? arguments[6] : void 0,
          Qt = arguments.length > 7 ? arguments[7] : void 0;
        const Ct = Jt._GetShaderCodeProcessing(this.name);
        if (Ct?.defineCustomBindings) {
          const dt = jt?.slice() ?? [];
          dt.push(...this.options.uniforms);
          const qt = bt?.slice() ?? [];
          qt.push(...this.options.samplers), tt = Ct.defineCustomBindings(this.name, tt, dt, qt), jt = dt, bt = qt
        }
        this.options.defines = tt || "";
        const Vt = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let pt;
        pt = this.options.extraInitializationsAsync ? async () => {
          await (Vt?.()), await this.options.extraInitializationsAsync()
        }: Vt, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Dt ?? this._shaderPath.vertex,
          fragment: Qt ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: jt || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: bt || this.options.samplers,
          defines: null !== tt ? tt : "",
          fallbacks: null,
          onCompiled: qt ?? this.options.onCompiled,
          onError: Kt ?? null,
          indexParameters: dt || this.options.indexParameters,
          processCodeAfterIncludes: Ct?.processCodeAfterIncludes ? (tt, jt) => Ct.processCodeAfterIncludes(this.name, tt, jt) : null,
          processFinalCode: Ct?.processFinalCode ? (tt, jt) => Ct.processFinalCode(this.name, tt, jt) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: pt
        }, this.options.engine) : this._drawWrapper.effect = new Wt.d(this._shaderPath, this.options.attributeNames, jt || this.options.uniforms, bt || this.options.samplerNames, this.options.engine, tt, void 0, qt || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, pt), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !tt && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Jt._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.HI().MI.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Jt.ForceGLSL = !1, Jt._CustomShaderCodeProcessing = {}
  },
  54222: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      Dispose: () => it,
      DumpData: () => rt,
      DumpDataAsync: () => ot,
      DumpFramebuffer: () => nt,
      DumpTools: () => Rt,
      EncodeImageAsync: () => Tt,
      RegisterDumpTools: () => lt
    });
    var dt = bt(41802),
      qt = bt(54194),
      Kt = bt(41912),
      Wt = bt(38584),
      Dt = bt(38570),
      Qt = bt(40187),
      Ct = bt(41865),
      Jt = bt(41805);
    let Vt = null;
    async function pt() {
      return Vt || (Vt = async function() {
        const tt = Dt.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        tt instanceof OffscreenCanvas && Qt.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: jt
        } = await Promise.resolve().then((() => bt(41665)));
        if (!jt.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const dt = new jt(tt, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Dt.d.Instances.pop(), Dt.d.OnEnginesDisposedObservable.add((tt => {
          dt && tt !== dt && !dt.bM && 0 === Dt.d.Instances.length && it()
        })), dt.getCaps().parallelShaderCompile = void 0;
        const Kt = new qt.e(dt),
          {
            passPixelShader: Wt
          } = await bt.e(690).then((() => bt(64841))),
          Ct = new qt.g({
            engine: dt,
            name: Wt.name,
            fragmentShader: Wt.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: tt,
          dumpEngine: {
            engine: dt,
            renderer: Kt,
            wrapper: Ct
          }
        }
      }()), await Vt
    }
    let It = (() => {
      var tt;
      let jt, bt = [];
      return tt = class {
        static async EncodeImageAsync(tt, jt, bt, dt, qt, Wt) {
          const Dt = await pt(),
            Qt = Dt.dumpEngine;
          Qt.engine.setSize(jt, bt, !0);
          const Ct = Qt.engine.createRawTexture(tt, jt, bt, 5, !1, !qt, 1);
          return Qt.renderer.setViewport(), Qt.renderer.applyEffectWrapper(Qt.wrapper), Qt.wrapper.effect._bindTexture("textureSampler", Ct), Qt.renderer.draw(), Ct.dispose(), await new Promise(((tt, jt) => {
            Kt.e.ToBlob(Dt.canvas, (bt => {
              bt ? tt(bt) : jt(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), dt, Wt)
          }))
        }
      }, (() => {
        const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [Jt.j], (0, dt.i)(tt, null, jt, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: tt => "EncodeImageAsync" in tt,
            get: tt => tt.EncodeImageAsync
          },
          metadata: qt
        }, null, bt), qt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: qt
        }), (0, dt.l)(tt, bt)
      })(), tt
    })();
    const Tt = It.EncodeImageAsync;
    async function nt(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Kt = arguments.length > 5 ? arguments[5] : void 0,
        Wt = arguments.length > 6 ? arguments[6] : void 0;
      const Dt = await bt.readPixels(0, 0, tt, jt);
      rt(tt, jt, new Uint8Array(Dt.buffer), dt, qt, Kt, !0, void 0, Wt)
    }
    async function ot(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        qt = arguments.length > 4 ? arguments[4] : void 0,
        Dt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Jt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Vt = arguments.length > 7 ? arguments[7] : void 0;
      if (bt instanceof Float32Array) {
        const tt = new Uint8Array(bt.length);
        let jt = bt.length;
        for (; jt--;) {
          const dt = bt[jt];
          tt[jt] = Math.round(255 * (0, Wt.Clamp)(dt))
        }
        bt = tt
      }
      const pt = await It.EncodeImageAsync(bt, tt, jt, dt, Dt, Vt);
      void 0 !== qt && Kt.e.DownloadBlob(pt, qt), pt.type !== dt && Qt.d.Warn(`DumpData: The requested mimeType '${dt}' is not supported. The result has mimeType '${pt.type}' instead.`);
      const Tt = await pt.arrayBuffer();
      return Jt ? Tt : `data:${dt};base64,${(0,Ct.h)(Tt)}`
    }

    function rt(tt, jt, bt, dt) {
      let qt = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== qt || dt || (qt = ""), ot(tt, jt, bt, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", qt, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((tt => {
        dt && dt(tt)
      }))
    }

    function it() {
      Vt && (Vt?.then((tt => {
        tt.canvas instanceof HTMLCanvasElement && tt.canvas.remove(), tt.dumpEngine && (tt.dumpEngine.engine.dispose(), tt.dumpEngine.renderer.dispose(), tt.dumpEngine.wrapper.dispose())
      })), Vt = null)
    }
    const Rt = {
      DumpData: rt,
      DumpDataAsync: ot,
      DumpFramebuffer: nt,
      Dispose: it
    };
    let zt = !1;

    function lt() {
      if (zt) return;
      zt = !0;
      Kt.e.DumpData = rt, Kt.e.DumpDataAsync = ot, Kt.e.DumpFramebuffer = nt
    }
  },
  54206: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => It,
      h: () => Tt,
      j: () => nt
    });
    var dt = bt(42298),
      qt = bt(54209),
      Kt = bt(41802),
      Wt = bt(54187),
      Dt = bt(41818),
      Qt = bt(54217),
      Ct = bt(41805);
    class Jt extends Wt.b {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(tt, jt) {
        let bt = arguments.length > 4 ? arguments[4] : void 0;
        const dt = {
          size: "number" === typeof jt ? jt : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: bt,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...jt
        };
        super(tt, Qt.e.FragmentUrl, {
          effectWrapper: "number" !== typeof jt && jt.effectWrapper ? void 0 : new Qt.e(tt, bt, dt),
          ...dt
        })
      }
      static _Parse(tt, jt, bt, dt) {
        return Dt.e.Parse((() => new Jt(tt.name, tt.options, jt, tt.renderTargetSamplingMode, tt._engine, tt.reusable)), tt, bt, dt)
      }
    }(() => {
      var tt;
      let jt, bt = Wt.b,
        dt = [];
      tt = class extends bt {
        get face() {
          return this._effectWrapper.face
        }
        set face(tt) {
          this._effectWrapper.face = tt
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(tt, jt) {
          let bt = arguments.length > 4 ? arguments[4] : void 0;
          const qt = {
            size: "number" === typeof jt ? jt : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: bt,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...jt
          };
          super(tt, Qt.e.FragmentUrl, {
            effectWrapper: "number" !== typeof jt && jt.effectWrapper ? void 0 : new Qt.c(tt, bt, qt),
            ...qt
          }), (0, Kt.l)(this, dt)
        }
        static _Parse(jt, bt, dt, qt) {
          return Dt.e.Parse((() => new tt(jt.name, jt.options, bt, jt.renderTargetSamplingMode, jt._engine, jt.reusable)), jt, dt, qt)
        }
      }, (() => {
        const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(bt[Symbol.metadata] ?? null) : void 0;
        jt = [(0, Ct.J)()], (0, Kt.i)(tt, null, jt, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: tt => "face" in tt,
            get: tt => tt.face
          },
          metadata: qt
        }, null, dt), qt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: qt
        })
      })()
    })();
    var Vt = bt(38584),
      pt = bt(41882);

    function It(tt, jt, bt, dt, qt, Kt, Dt, Qt) {
      const Ct = jt.HI();
      return jt.isReady = !1, qt = qt ?? jt.samplingMode, dt = dt ?? jt.type, Kt = Kt ?? jt.format, Dt = Dt ?? jt.width, Qt = Qt ?? jt.height, -1 === dt && (dt = 0), new Promise((Jt => {
        const Vt = new Wt.b("postprocess", tt, null, null, 1, null, qt, Ct, !1, void 0, dt, void 0, null, !1, Kt);
        Vt.externalTextureSamplerBinding = !0;
        const pt = Ct.createRenderTargetTexture({
          width: Dt,
          height: Qt
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: qt,
          type: dt,
          format: Kt
        });
        Vt.onEffectCreatedObservable.addOnce((tt => {
          tt.executeWhenCompiled((() => {
            Vt.onApply = tt => {
              tt._bindTexture("textureSampler", jt), tt.setFloat2("scale", 1, 1)
            }, bt.postProcessManager.directRender([Vt], pt, !0), Ct.restoreDefaultFramebuffer(), Ct._releaseTexture(jt), Vt && Vt.dispose(), pt._swapAndDie(jt), jt.type = dt, jt.format = 5, jt.isReady = !0, Jt(jt)
          }))
        }))
      }))
    }
    async function Tt(tt, jt, Kt) {
      let Dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Ct = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Jt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(tt) {
        if (tt.isReady()) return;
        if (tt.loadingError) throw new Error(tt.errorObject?.message || `Texture ${tt.name} errored while loading.`);
        const jt = tt.onLoadObservable;
        if (jt) return await new Promise((tt => jt.addOnce((() => tt()))));
        const bt = tt._texture?.onLoadedObservable;
        if (bt) return await new Promise((tt => bt.addOnce((() => tt()))));
        throw new Error(`Cannot determine readiness of texture ${tt.name}.`)
      }(tt);
      const pt = tt.getInternalTexture(),
        It = tt.is3D || !!pt?.is3D,
        {
          width: Tt,
          height: nt
        } = tt.getSize(),
        ot = jt ?? Tt,
        rt = Kt ?? nt;
      if (Ct || It || function(tt) {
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
        }(tt.textureFormat) || ot !== Tt || rt !== nt) {
        if (tt.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${Ct?"RTT":"compression"} is not supported.`);
        return await async function(tt, jt, Kt, Dt, Qt) {
          let Ct = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Jt = tt.Hx(),
            Vt = Jt.HI(),
            pt = tt.getInternalTexture(),
            It = tt.is3D || !!pt?.is3D;
          let Tt;
          if (Vt.isWebGPU ? It ? await bt.e(686).then((() => bt(64824))) : tt.isCube ? await bt.e(687).then((() => bt(64828))) : await bt.e(688).then((() => bt(64832))) : It ? await bt.e(683).then((() => bt(64810))) : tt.isCube ? await bt.e(684).then((() => bt(64817))) : await bt.e(685).then((() => bt(64821))), It) Tt = new Wt.b("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: dt.g.NEAREST_NEAREST_MIPNEAREST,
            engine: Vt,
            shaderLanguage: Vt.isWebGPU ? 1 : 0
          });
          else if (tt.isCube) {
            const tt = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            Tt = new Wt.b("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: dt.g.NEAREST_NEAREST_MIPNEAREST,
              engine: Vt,
              defines: tt[Dt],
              shaderLanguage: Vt.isWebGPU ? 1 : 0
            })
          } else Tt = new Wt.b("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: dt.g.NEAREST_NEAREST_MIPNEAREST,
            engine: Vt,
            shaderLanguage: Vt.isWebGPU ? 1 : 0
          });
          await new Promise((tt => {
            Tt.onEffectCreatedObservable.addOnce((jt => {
              jt.executeWhenCompiled((() => {
                tt(0)
              }))
            }))
          }));
          const nt = new qt.e("temp", {
            width: jt,
            height: Kt
          }, Jt, !1);
          Tt.onApply = function(jt) {
            jt.setTexture("textureSampler", tt), jt.setFloat("lod", Qt), jt.setInt("gamma", tt.gammaSpace ? 1 : 0), It && jt.setFloat("slice", Ct)
          };
          try {
            if (nt.renderTarget && pt) {
              const bt = pt.samplingMode;
              0 !== Qt ? tt.updateSamplingMode(dt.g.NEAREST_NEAREST_MIPNEAREST) : tt.updateSamplingMode(dt.g.NEAREST_NEAREST), Jt.postProcessManager.directRender([Tt], nt.renderTarget, !0), tt.updateSamplingMode(bt);
              const qt = await Vt.readPixels(0, 0, jt, Kt),
                Wt = new Uint8Array(qt.buffer, qt.byteOffset, qt.byteLength);
              return Vt.unBindFramebuffer(nt.renderTarget), Wt
            }
            throw Error("Render to texture failed.")
          } finally {
            nt.dispose(), Tt.dispose()
          }
        }(tt, ot, rt, Dt, Qt, Jt)
      }
      let it = await tt.readPixels(Dt, Qt);
      if (!it) throw new Error(`Failed to read pixels from texture ${tt.name}.`);
      if (it instanceof Float32Array) {
        const tt = new Uint8Array(it.length);
        let jt = it.length;
        for (; jt--;) {
          const bt = it[jt];
          tt[jt] = Math.round(255 * (0, Vt.Clamp)(bt))
        }
        it = tt
      }
      const Rt = ot * rt,
        zt = 4 * Rt;
      if (it.length !== zt) {
        const tt = 0 === Rt ? 0 : it.length / Rt;
        if (1 === tt || 2 === tt || 3 === tt) {
          const jt = new Uint8Array(zt);
          for (let bt = 0, dt = 0, qt = 0; bt < Rt; bt++, qt += 4) {
            const bt = it[dt++];
            if (1 === tt) {
              jt[qt] = bt, jt[qt + 1] = bt, jt[qt + 2] = bt, jt[qt + 3] = 255;
              continue
            }
            const Kt = it[dt++];
            2 !== tt ? (jt[qt] = bt, jt[qt + 1] = Kt, jt[qt + 2] = it[dt++], jt[qt + 3] = 255) : (jt[qt] = bt, jt[qt + 1] = Kt, jt[qt + 2] = 0, jt[qt + 3] = 255)
          }
          return jt
        }
      }
      return it
    }
    const nt = {
      CreateResizedCopy: function(tt, jt, bt) {
        let Kt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Wt = tt.Hx(),
          Dt = Wt.HI(),
          Qt = new qt.e("resized" + tt.name, {
            width: jt,
            height: bt
          }, Wt, !tt.noMipmap, !0, tt._texture.type, !1, tt.samplingMode, !1);
        Qt.wrapU = tt.wrapU, Qt.wrapV = tt.wrapV, Qt.uOffset = tt.uOffset, Qt.vOffset = tt.vOffset, Qt.uScale = tt.uScale, Qt.vScale = tt.vScale, Qt.uAng = tt.uAng, Qt.vAng = tt.vAng, Qt.wAng = tt.wAng, Qt.coordinatesIndex = tt.coordinatesIndex, Qt.level = tt.level, Qt.anisotropicFilteringLevel = tt.anisotropicFilteringLevel, Qt._texture.isReady = !1, tt.wrapU = dt.g.CLAMP_ADDRESSMODE, tt.wrapV = dt.g.CLAMP_ADDRESSMODE;
        const Ct = new Jt("pass", 1, null, Kt ? dt.g.BILINEAR_SAMPLINGMODE : dt.g.NEAREST_SAMPLINGMODE, Dt, !1, 0);
        return Ct.externalTextureSamplerBinding = !0, Ct.onEffectCreatedObservable.addOnce((jt => {
          jt.executeWhenCompiled((() => {
            Ct.onApply = function(jt) {
              jt.setTexture("textureSampler", tt)
            };
            const jt = Qt.renderTarget;
            jt && (Wt.postProcessManager.directRender([Ct], jt), Dt.unBindFramebuffer(jt), Qt.disposeFramebufferObjects(), Ct.dispose(), Qt.getInternalTexture().isReady = !0)
          }))
        })), Qt
      },
      ApplyPostProcess: It,
      ToHalfFloat: pt.g,
      FromHalfFloat: pt.c,
      GetTextureDataAsync: Tt
    }
  },
  54187: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Tt
    });
    var dt = bt(41802),
      qt = bt(41921),
      Kt = bt(38578),
      Wt = bt(38548),
      Dt = bt(41670),
      Qt = bt(41805),
      Ct = bt(41818),
      Jt = bt(38591),
      Vt = bt(41720),
      pt = bt(41754),
      It = bt(54194);
    let Tt = (() => {
        var tt;
        let jt, Dt, Vt, Tt, nt, rt, it, Rt, zt, lt, Bt, Yt, Nt, vt, Ot, St, Mt = [],
          Ht = [],
          ct = [],
          st = [],
          mt = [],
          et = [],
          Ut = [],
          Gt = [],
          xt = [],
          ht = [],
          Zt = [],
          Pt = [],
          ut = [],
          gt = [],
          Xt = [],
          Et = [],
          Ft = [],
          yt = [],
          Lt = [],
          kt = [],
          ft = [],
          wt = [],
          At = [],
          tj = [],
          jj = [],
          bj = [],
          dj = [],
          qj = [],
          Kj = [];
        return tt = class {
          static get ForceGLSL() {
            return It.g.ForceGLSL
          }
          static set ForceGLSL(tt) {
            It.g.ForceGLSL = tt
          }
          static RegisterShaderCodeProcessing(tt, jt) {
            It.g.RegisterShaderCodeProcessing(tt, jt)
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
            return this.I9
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.ljt(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(jt, bt, Dt, Qt, Ct, Jt) {
            let Vt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              pt = arguments.length > 7 ? arguments[7] : void 0,
              Tt = arguments.length > 8 ? arguments[8] : void 0,
              nt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              rt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              it = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Rt = arguments.length > 12 ? arguments[12] : void 0,
              zt = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              lt = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Bt = arguments.length > 15 ? arguments[15] : void 0,
              Yt = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, dt.l)(this, Mt), null), this.uniqueId = (0, dt.l)(this, Ht, void 0), this.width = ((0, dt.l)(this, ct), (0, dt.l)(this, st, -1)), this.height = ((0, dt.l)(this, mt), (0, dt.l)(this, et, -1)), this.nodeMaterialSource = ((0, dt.l)(this, Ut), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, dt.l)(this, Gt, void 0), this.clearColor = ((0, dt.l)(this, xt), (0, dt.l)(this, ht, void 0)), this.autoClear = ((0, dt.l)(this, Zt), (0, dt.l)(this, Pt, !0)), this.forceAutoClearInAlphaMode = ((0, dt.l)(this, ut), (0, dt.l)(this, gt, !1)), this.alphaConstants = ((0, dt.l)(this, Xt), (0, dt.l)(this, Et, void 0)), this.animations = ((0, dt.l)(this, Ft), []), this.enablePixelPerfectMode = (0, dt.l)(this, yt, !1), this.forceFullscreenViewport = ((0, dt.l)(this, Lt), (0, dt.l)(this, kt, !0)), this.inspectableCustomProperties = (0, dt.l)(this, ft), this.scaleMode = (0, dt.l)(this, wt, 1), this.alwaysForcePOT = ((0, dt.l)(this, At), (0, dt.l)(this, tj, !1)), this._samples = ((0, dt.l)(this, jj), (0, dt.l)(this, bj, 1)), this.adaptScaleToCurrentViewport = ((0, dt.l)(this, dj), (0, dt.l)(this, qj, !1)), this.doNotSerialize = ((0, dt.l)(this, Kj), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new qt.g(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Wt.n(1, 1), this._texelSize = Wt.n.Zero(), this.onActivateObservable = new Kt.d, this.onSizeChangedObservable = new Kt.d, this.onApplyObservable = new Kt.d, this.onBeforeRenderObservable = new Kt.d, this.onAfterRenderObservable = new Kt.d, this.Zx = new Kt.d, ot();
            let Nt, vt = 1,
              Ot = null;
            if (Dt && !Array.isArray(Dt)) {
              const tt = Dt;
              Dt = tt.uniforms ?? null, Qt = tt.samplers ?? null, vt = tt.size ?? 1, Jt = tt.camera ?? null, Vt = tt.samplingMode ?? 1, pt = tt.engine, Tt = tt.reusable, nt = Array.isArray(tt.defines) ? tt.defines.join("\n") : tt.defines ?? null, rt = tt.textureType ?? 0, it = tt.vertexUrl ?? "postprocess", Rt = tt.indexParameters, zt = tt.blockCompilation ?? !1, lt = tt.textureFormat ?? 5, Bt = tt.shaderLanguage ?? 0, Ot = tt.uniformBuffers ?? null, Yt = tt.extraInitializations, Nt = tt.effectWrapper
            } else Ct && (vt = "number" === typeof Ct ? Ct : {
              width: Ct.width,
              height: Ct.height
            });
            if (this._useExistingThinPostProcess = !!Nt, this._effectWrapper = Nt ?? new It.g({
                name: jt,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: bt,
                engine: pt || Jt?.Hx().HI(),
                uniforms: Dt,
                samplers: Qt,
                uniformBuffers: Ot,
                defines: nt,
                vertexUrl: it,
                indexParameters: Rt,
                blockCompilation: !0,
                shaderLanguage: Bt,
                extraInitializations: void 0
              }), this.name = jt, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Jt ? (this.I9 = Jt, this._scene = Jt.Hx(), Jt.attachPostProcess(this), this._engine = this._scene.HI(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : pt && (this._engine = pt, this._engine.postProcesses.push(this)), this._options = vt, this.renderTargetSamplingMode = Vt || 1, this._reusable = Tt || !1, this._textureType = rt, this._textureFormat = lt, this._shaderLanguage = Bt || 0, this._samplers = Qt || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = bt, this._vertexUrl = it, this._parameters = Dt || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Ot || [], this._indexParameters = Rt, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const jt = [];
              this._gatherImports(this._engine.isWebGPU && !tt.ForceGLSL, jt), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(zt, nt, Yt, jt)
            }
          }
          _gatherImports() {
            let tt = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? tt.push(Promise.all([bt.e(682).then((() => bt(64793)))])) : tt.push(Promise.all([bt.e(672).then((() => bt(64671)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          HI() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(tt) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = tt, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new qt.g(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              dt = arguments.length > 3 ? arguments[3] : void 0,
              qt = arguments.length > 4 ? arguments[4] : void 0,
              Kt = arguments.length > 5 ? arguments[5] : void 0,
              Wt = arguments.length > 6 ? arguments[6] : void 0,
              Dt = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(tt, jt, bt, dt, qt, Kt, Wt, Dt), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(tt, jt) {
            let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let qt = 0; qt < this._textureCache.length; qt++)
              if (this._textureCache[qt].texture.width === tt.width && this._textureCache[qt].texture.height === tt.height && this._textureCache[qt].postProcessChannel === bt && this._textureCache[qt].texture._generateDepthBuffer === jt.generateDepthBuffer && this._textureCache[qt].texture.samples === jt.samples) return this._textureCache[qt].texture;
            const dt = this._engine.createRenderTargetTexture(tt, jt);
            return this._textureCache.push({
              texture: dt,
              postProcessChannel: bt,
              lastUsedRenderId: -1
            }), dt
          }
          _flushTextureCache() {
            const tt = this._renderId;
            for (let jt = this._textureCache.length - 1; jt >= 0; jt--)
              if (tt - this._textureCache[jt].lastUsedRenderId > 100) {
                let tt = !1;
                for (let bt = 0; bt < this._textures.length; bt++)
                  if (this._textures.data[bt] === this._textureCache[jt].texture) {
                    tt = !0;
                    break
                  } tt || (this._textureCache[jt].texture.dispose(), this._textureCache.splice(jt, 1))
              }
          }
          resize(tt, jt) {
            let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = tt, this.height = jt;
            let Kt = null;
            if (bt)
              for (let Qt = 0; Qt < bt._postProcesses.length; Qt++)
                if (null !== bt._postProcesses[Qt]) {
                  Kt = bt._postProcesses[Qt];
                  break
                } const Wt = {
                width: this.width,
                height: this.height
              },
              Dt = {
                generateMipMaps: dt,
                generateDepthBuffer: qt || Kt === this,
                generateStencilBuffer: (qt || Kt === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Wt, Dt, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Wt, Dt, 1)), this._texelSize.ljt(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let tt;
            if (this._shareOutputWithPostProcess) tt = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) tt = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let jt;
              tt = this.inputTexture;
              for (let bt = 0; bt < this._textureCache.length; bt++)
                if (this._textureCache[bt].texture === tt) {
                  jt = this._textureCache[bt];
                  break
                } jt && (jt.lastUsedRenderId = this._renderId)
            }
            return tt
          }
          activate(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              bt = arguments.length > 2 ? arguments[2] : void 0;
            const dt = null === tt || void 0 !== tt.cameraRigMode ? tt || this.I9 : null,
              qt = dt?.Hx() ?? tt,
              Kt = qt.HI(),
              Wt = Kt.getCaps().maxTextureSize,
              Dt = (jt ? jt.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Qt = (jt ? jt.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Ct = this._options.width || Dt,
              Jt = this._options.height || Qt;
            const Vt = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let It = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const tt = Kt.currentViewport;
                tt && (Ct *= tt.width, Jt *= tt.height)
              }(Vt || this.alwaysForcePOT) && (this._options.width || (Ct = Kt.needPOTTextures ? (0, pt.e)(Ct, Wt, this.scaleMode) : Ct), this._options.height || (Jt = Kt.needPOTTextures ? (0, pt.e)(Jt, Wt, this.scaleMode) : Jt)), this.width === Ct && this.height === Jt && (It = this._getTarget()) || this.resize(Ct, Jt, dt, Vt, bt), this._textures.forEach((tt => {
                tt.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(tt, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return It || (It = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.ljt(Dt / Ct, Qt / Jt), this._engine.bindFramebuffer(It, 0, Dt, Qt, this.forceFullscreenViewport)) : (this._scaleRatio.ljt(1, 1), this._engine.bindFramebuffer(It, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(dt), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : qt.clearColor, qt._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), It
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
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.HI().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), tt = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", tt?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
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
            let jt;
            if (tt = tt || this.I9, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (jt = this._parentContainer.postProcesses.indexOf(this), jt > -1 && this._parentContainer.postProcesses.splice(jt, 1), this._parentContainer = null), jt = this._engine.postProcesses.indexOf(this), -1 !== jt && this._engine.postProcesses.splice(jt, 1), this.Zx.notifyObservers(), tt) {
              if (tt.detachPostProcess(this), jt = tt._postProcesses.indexOf(this), 0 === jt && tt._postProcesses.length > 0) {
                const tt = this.I9._getFirstPostProcess();
                tt && tt.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const tt = Ct.e.Serialize(this),
              jt = this.getCamera() || this._scene && this._scene.activeCamera;
            return tt.customType = "BABYLON." + this.getClassName(), tt.cameraId = jt ? jt.id : null, tt.reusable = this._reusable, tt.textureType = this._textureType, tt.fragmentUrl = this._fragmentUrl, tt.parameters = this._parameters, tt.samplers = this._samplers, tt.uniformBuffers = this._uniformBuffers, tt.options = this._options, tt.defines = this._postProcessDefines, tt.textureFormat = this._textureFormat, tt.vertexUrl = this._vertexUrl, tt.indexParameters = this._indexParameters, tt
          }
          clone() {
            const jt = this.serialize();
            jt._engine = this._engine, jt.cameraId = null;
            const bt = tt.Parse(jt, this._scene, "");
            return bt ? (bt.onActivateObservable = this.onActivateObservable.clone(), bt.onSizeChangedObservable = this.onSizeChangedObservable.clone(), bt.onApplyObservable = this.onApplyObservable.clone(), bt.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), bt.onAfterRenderObservable = this.onAfterRenderObservable.clone(), bt._prePassEffectConfiguration = this._prePassEffectConfiguration, bt) : null
          }
          static Parse(tt, jt, bt) {
            const dt = (0, Jt.c)(tt.customType);
            if (!dt || !dt._Parse) return null;
            const qt = jt ? jt.getCameraById(tt.cameraId) : null;
            return dt._Parse(tt, qt, jt, bt)
          }
          static _Parse(jt, bt, dt, qt) {
            return Ct.e.Parse((() => new tt(jt.name, jt.fragmentUrl, jt.parameters, jt.samplers, jt.options, bt, jt.renderTargetSamplingMode, jt._engine, jt.reusable, jt.defines, jt.textureType, jt.vertexUrl, jt.indexParameters, !1, jt.textureFormat)), jt, dt, qt)
          }
        }, (() => {
          const bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          jt = [(0, Qt.J)()], Dt = [(0, Qt.J)()], Vt = [(0, Qt.J)()], Tt = [(0, Qt.J)()], nt = [(0, Qt.J)()], rt = [(0, Qt.p)()], it = [(0, Qt.J)()], Rt = [(0, Qt.J)()], zt = [(0, Qt.J)()], lt = [(0, Qt.J)()], Bt = [(0, Qt.J)()], Yt = [(0, Qt.J)()], Nt = [(0, Qt.J)()], vt = [(0, Qt.J)()], Ot = [(0, Qt.J)("samples")], St = [(0, Qt.J)()], (0, dt.i)(tt, null, Dt, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: tt => "name" in tt,
              get: tt => tt.name
            },
            metadata: bt
          }, null, Mt), (0, dt.i)(tt, null, zt, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "alphaMode" in tt,
              get: tt => tt.alphaMode
            },
            metadata: bt
          }, null, Mt), (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: tt => "uniqueId" in tt,
              get: tt => tt.uniqueId,
              set: (tt, jt) => {
                tt.uniqueId = jt
              }
            },
            metadata: bt
          }, Ht, ct), (0, dt.i)(null, null, Vt, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: tt => "width" in tt,
              get: tt => tt.width,
              set: (tt, jt) => {
                tt.width = jt
              }
            },
            metadata: bt
          }, st, mt), (0, dt.i)(null, null, Tt, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: tt => "height" in tt,
              get: tt => tt.height,
              set: (tt, jt) => {
                tt.height = jt
              }
            },
            metadata: bt
          }, et, Ut), (0, dt.i)(null, null, nt, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "renderTargetSamplingMode" in tt,
              get: tt => tt.renderTargetSamplingMode,
              set: (tt, jt) => {
                tt.renderTargetSamplingMode = jt
              }
            },
            metadata: bt
          }, Gt, xt), (0, dt.i)(null, null, rt, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "clearColor" in tt,
              get: tt => tt.clearColor,
              set: (tt, jt) => {
                tt.clearColor = jt
              }
            },
            metadata: bt
          }, ht, Zt), (0, dt.i)(null, null, it, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: tt => "autoClear" in tt,
              get: tt => tt.autoClear,
              set: (tt, jt) => {
                tt.autoClear = jt
              }
            },
            metadata: bt
          }, Pt, ut), (0, dt.i)(null, null, Rt, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "forceAutoClearInAlphaMode" in tt,
              get: tt => tt.forceAutoClearInAlphaMode,
              set: (tt, jt) => {
                tt.forceAutoClearInAlphaMode = jt
              }
            },
            metadata: bt
          }, gt, Xt), (0, dt.i)(null, null, lt, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: tt => "alphaConstants" in tt,
              get: tt => tt.alphaConstants,
              set: (tt, jt) => {
                tt.alphaConstants = jt
              }
            },
            metadata: bt
          }, Et, Ft), (0, dt.i)(null, null, Bt, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "enablePixelPerfectMode" in tt,
              get: tt => tt.enablePixelPerfectMode,
              set: (tt, jt) => {
                tt.enablePixelPerfectMode = jt
              }
            },
            metadata: bt
          }, yt, Lt), (0, dt.i)(null, null, Yt, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: tt => "forceFullscreenViewport" in tt,
              get: tt => tt.forceFullscreenViewport,
              set: (tt, jt) => {
                tt.forceFullscreenViewport = jt
              }
            },
            metadata: bt
          }, kt, ft), (0, dt.i)(null, null, Nt, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "scaleMode" in tt,
              get: tt => tt.scaleMode,
              set: (tt, jt) => {
                tt.scaleMode = jt
              }
            },
            metadata: bt
          }, wt, At), (0, dt.i)(null, null, vt, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: tt => "alwaysForcePOT" in tt,
              get: tt => tt.alwaysForcePOT,
              set: (tt, jt) => {
                tt.alwaysForcePOT = jt
              }
            },
            metadata: bt
          }, tj, jj), (0, dt.i)(null, null, Ot, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: tt => "_samples" in tt,
              get: tt => tt._samples,
              set: (tt, jt) => {
                tt._samples = jt
              }
            },
            metadata: bt
          }, bj, dj), (0, dt.i)(null, null, St, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: tt => "adaptScaleToCurrentViewport" in tt,
              get: tt => tt.adaptScaleToCurrentViewport,
              set: (tt, jt) => {
                tt.adaptScaleToCurrentViewport = jt
              }
            },
            metadata: bt
          }, qj, Kj), bt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bt
          })
        })(), tt
      })(),
      nt = !1;

    function ot() {
      nt || (nt = !0, Vt.e.prototype.setTextureFromPostProcess = function(tt, jt, bt) {
        let dt = null;
        jt && (jt._forcedOutputTexture ? dt = jt._forcedOutputTexture : jt._textures.data[jt._currentRenderTextureInd] && (dt = jt._textures.data[jt._currentRenderTextureInd])), this._bindTexture(tt, dt?.texture ?? null, bt)
      }, Vt.e.prototype.setTextureFromPostProcessOutput = function(tt, jt, bt) {
        this._bindTexture(tt, jt?._outputTexture?.texture ?? null, bt)
      }, Dt.d.prototype.setTextureFromPostProcess = function(tt, jt) {
        this._engine.setTextureFromPostProcess(this._samplers[tt], jt, tt)
      }, Dt.d.prototype.setTextureFromPostProcessOutput = function(tt, jt) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[tt], jt, tt)
      }, (0, Jt.g)("BABYLON.PostProcess", Tt))
    }
  },
  54217: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      e: () => Kt
    });
    var dt = bt(54194),
      qt = bt(38570);
    class Kt extends dt.g {
      _gatherImports(tt, jt) {
        tt ? (this._webGPUReady = !0, jt.push(Promise.all([bt.e(689).then((() => bt(64838)))]))) : jt.push(Promise.all([bt.e(690).then((() => bt(64841)))])), super._gatherImports(tt, jt)
      }
      constructor(tt) {
        let jt = arguments.length > 2 ? arguments[2] : void 0;
        const bt = {
          name: tt,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || qt.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Kt.FragmentUrl,
          ...jt
        };
        bt.engine || (bt.engine = qt.d.LastCreatedEngine), super(bt)
      }
    }
    Kt.FragmentUrl = "pass";
    class Wt extends dt.g {
      _gatherImports(tt, jt) {
        tt ? (this._webGPUReady = !0, jt.push(Promise.all([bt.e(691).then((() => bt(64843)))]))) : jt.push(Promise.all([bt.e(692).then((() => bt(64851)))])), super._gatherImports(tt, jt)
      }
      constructor(tt) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: tt,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || qt.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Wt.FragmentUrl,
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
    Wt.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);