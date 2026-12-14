export const id = 83;
export const ids = [83];
export const modules = {
  42007: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => ZY,
      h: () => fY
    });
    var lY = bY(739),
      HY = bY(29),
      vY = bY(12191);
    const qY = "replayFileKeptForReload",
      BY = "replayFileKeptForReloadAt",
      VY = "replayFileKeptForReloadTab",
      yY = 3e5,
      pY = 5e3;
    async function ZY(YY, QY) {
      const bY = Date.now(),
        vY = {
          at: bY,
          bytes: YY,
          source: QY
        },
        yY = await Promise.race([(async () => await HY.h.setItem(BY, bY) && HY.h.setItem(qY, vY))(), (0, lY.M)(pY).then((() => !1))]);
      yY || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const ZY = {
        at: bY,
        kp: yY
      };
      HY.m.setItem(VY, ZY)
    }
    async function fY() {
      var YY;
      const QY = HY.m.getItem(VY);
      null !== QY && HY.m.removeItem(VY);
      const bY = Date.now(),
        lY = await HY.h.getItem(BY),
        pY = null !== QY && bY - QY.at <= yY,
        ZY = null !== QY && lY === QY.at;
      let fY = null;
      if (null !== lY && (ZY || ("number" !== typeof lY || bY - lY > yY)) && (fY = pY && ZY && QY.kp ? await HY.h.getItem(qY) : null, await Promise.all([HY.h.removeItem(BY), HY.h.removeItem(qY)])), !pY) return null;
      if ((null === (YY = fY) || void 0 === YY ? void 0 : YY.at) !== QY.at) throw new Error(vY.e.replayNotKept.text);
      return {
        bytes: fY.bytes,
        source: fY.source
      }
    }
  },
  41999: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY,
      f: () => vY,
      j: () => HY
    });
    const lY = [9];

    function HY(YY) {
      return lY.includes(YY)
    }

    function vY(YY) {
      return null !== YY && YY >= 3 && YY < lY[0]
    }
  },
  65434: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      HOLD_TIMEOUT_MS: () => yY,
      ReplayViewer: () => ZY
    });
    var lY = bY(12191),
      HY = bY(42007),
      vY = bY(41999),
      qY = bY(6922),
      BY = bY(7455),
      VY = bY(54395);
    const yY = 1e4,
      pY = new Set(["Cf"]);
    class ZY {
      constructor(YY) {
        var QY;
        this.deps = YY, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (QY = YY.now) && void 0 !== QY ? QY : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== BY.qd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get held() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? lY.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(YY, QY) {
        var bY, vY, qY, VY;
        const {
          client: yY
        } = this.deps;
        if (!this.playback) {
          if (!yY.setPlayback(!0)) throw new Error(lY.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const pY = this.epoch;
        let ZY;
        try {
          var fY;
          ZY = await yY.open(YY, (() => (0, HY.e)(YY, QY)), null !== (fY = QY.followEntityId) && void 0 !== fY ? fY : null)
        } finally {
          this.loadingOpens--
        }
        if (pY !== this.epoch && "reloading" !== ZY) throw new Error(lY.e.coreStopped.text);
        if ("opening" !== ZY) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const YY = function(YY) {
            switch (YY) {
              case "reloading":
                return null;
              case "stopped":
              case BY.ed.ModuleTrap:
                return lY.e.coreStopped;
              case BY.ed.ModuleLoad:
                return lY.e.viewerLoadFailed;
              case BY.ed.TooLarge:
                return lY.e.cantOpen
            }
          }(ZY);
          if (null === YY) return;
          throw new Error(YY.text)
        }
        return this.rejectSave(new Error(lY.e.saveClosed.text)), this.fileName = null !== (bY = null !== (vY = QY.fileName) && void 0 !== vY ? vY : null === (qY = QY.fileHandle) || void 0 === qY ? void 0 : qY.name) && void 0 !== bY ? bY : null, this.fileHandle = null !== (VY = QY.fileHandle) && void 0 !== VY ? VY : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((YY, QY) => {
          this.pendingOpen = {
            resolve: YY,
            reject: QY
          }
        }))
      }
      play() {
        this.holds.has("Cf") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Cf")
      }
      seek(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bY = this.lastView;
        null !== bY && (QY || YY < bY.AZ) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(YY, QY)
      }
      setSpeed(YY) {
        this.deps.client.setSpeed(YY)
      }
      setCameraMode(YY) {
        this.deps.client.setCameraMode(YY)
      }
      cycleCameraMode() {
        const YY = this.lastView;
        null !== YY && YY.state !== BY.qd.None && this.setCameraMode(VY.b[(VY.b.indexOf(YY.cameraMode) + 1) % VY.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(YY) {
        this.edited(this.deps.client.setKeyframe(YY))
      }
      moveKeyframe(YY, QY) {
        this.edited(this.deps.client.moveKeyframe(YY, QY))
      }
      deleteKeyframes(YY, QY) {
        this.edited(this.deps.client.deleteKeyframes(YY, QY))
      }
      setMark(YY) {
        this.edited(this.deps.client.setMark(YY))
      }
      crop(YY, QY) {
        return !(QY <= YY) && (null !== this.pendingSave ? (this.deps.notify(lY.e.saveBusy), !1) : !!this.deps.client.crop(YY, QY) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(lY.e.saveBusy.text)) : new Promise(((YY, QY) => {
          const bY = {
            resolve: YY,
            reject: QY
          };
          this.pendingSave = bY, this.editsAtSave = this.edits, this.deps.client.save((0, VY.e)()).then((YY => {
            this.pendingSave === bY && this.saveStarted(YY)
          }), (YY => {
            this.pendingSave === bY && this.rejectSave(YY instanceof Error ? YY : new Error(String(YY)))
          }))
        }))
      }
      saveStarted(YY) {
        switch (YY) {
          case "sealing":
            return;
          case "busy":
            return void this.saveFailed(!0);
          case "refused":
            return void(this.saveRefused = !0);
          case "tooLarge":
            return void this.saveFailed(!1)
        }
      }
      markSaved(YY, QY) {
        var bY, lY;
        this.fileHandle = YY, this.fileName = null !== (bY = null !== (lY = null === YY || void 0 === YY ? void 0 : YY.name) && void 0 !== lY ? lY : QY) && void 0 !== bY ? bY : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(lY.e.coreStopped.text)), this.rejectSave(new Error(lY.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var YY, QY, bY;
        const lY = this.deps.client.view(),
          HY = lY !== this.lastView;
        this.lastView = lY, this.opening && null !== lY && lY.state !== BY.qd.None && lY.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, qY.c)()), this.cropAsked ? (this.cropAsked = !1, null !== lY && lY.state === BY.qd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== lY && lY.state !== BY.qd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const vY = 0 === this.settleFrames && 0 === (null !== (YY = null === (QY = (bY = this.deps).meshPending) || void 0 === QY ? void 0 : QY.call(bY)) && void 0 !== YY ? YY : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && vY && this.release("opening"), this.holds.has("seek") && vY && this.release("seek"), this.holds.has("crop") && !this.cropRunning && vY && this.release("crop");
        const VY = this.now();
        for (const [qY, BY] of this.holds) !pY.has(qY) && VY - BY >= yY && this.release(qY);
        this.saveRefused && !this.cropping && this.saveFailed(!1), HY && this.deps.onChange()
      }
      cropped() {
        (0, qY.c)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(YY) {
        switch (YY.reason) {
          case BY.ed.TooLarge:
            break;
          case BY.ed.Open:
          case BY.ed.NothingStaged: {
            this.opening = !1, this.release("opening");
            const QY = (0, vY.f)(YY.version) ? lY.e.replayTooOld : lY.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(QY), this.settleOpen(new Error(QY.text));
            break
          }
          case BY.ed.Crop:
            if (YY.code === BY.bd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(lY.e.cropFailed);
            break;
          case BY.ed.ModuleTrap:
          case BY.ed.ModuleLoad:
          case BY.ed.Port:
            this.moduleEnded(YY.reason === BY.ed.ModuleTrap ? lY.e.coreStopped : lY.e.cantOpen);
            break;
          case BY.ed.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${YY.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(YY) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(YY), this.settleOpen(new Error(YY.text))
      }
      saveDone(YY) {
        const QY = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === QY || void 0 === QY || QY.resolve(YY)
      }
      saveFailed(YY) {
        this.rejectSave(new Error(YY ? lY.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(YY) {
        YY && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(lY.e.cropBusy.text)) : this.deps.notify(lY.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(YY) {
        const QY = this.pendingOpen;
        this.pendingOpen = null, null === YY ? null === QY || void 0 === QY || QY.resolve() : null === QY || void 0 === QY || QY.reject(YY)
      }
      rejectSave(YY) {
        const QY = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === QY || void 0 === QY || QY.reject(YY)
      }
      hold(YY) {
        const QY = 0 === this.holds.size;
        this.holds.set(YY, this.now()), QY && this.deps.setHoldDraws(!0)
      }
      release(YY) {
        this.holds.delete(YY) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);