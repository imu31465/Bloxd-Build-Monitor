export const id = 83;
export const ids = [83];
export const modules = {
  41655: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => hO,
      h: () => VO
    });
    var kO = EO(692),
      LO = EO(32),
      zO = EO(11939);
    const nO = "replayFileKeptForReload",
      dO = "replayFileKeptForReloadAt",
      BO = "replayFileKeptForReloadTab",
      HO = 3e5,
      QO = 5e3;
    async function hO(OO, yO) {
      const EO = Date.now(),
        zO = {
          at: EO,
          bytes: OO,
          source: yO
        },
        HO = await Promise.race([(async () => await LO.g.setItem(dO, EO) && LO.g.setItem(nO, zO))(), (0, kO.I)(QO).then((() => !1))]);
      HO || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const hO = {
        at: EO,
        hh: HO
      };
      LO.k.setItem(BO, hO)
    }
    async function VO() {
      var OO;
      const yO = LO.k.getItem(BO);
      null !== yO && LO.k.removeItem(BO);
      const EO = Date.now(),
        kO = await LO.g.getItem(dO),
        QO = null !== yO && EO - yO.at <= HO,
        hO = null !== yO && kO === yO.at;
      let VO = null;
      if (null !== kO && (hO || ("number" !== typeof kO || EO - kO > HO)) && (VO = QO && hO && yO.hh ? await LO.g.getItem(nO) : null, await Promise.all([LO.g.removeItem(dO), LO.g.removeItem(nO)])), !QO) return null;
      if ((null === (OO = VO) || void 0 === OO ? void 0 : OO.at) !== yO.at) throw new Error(zO.c.replayNotKept.text);
      return {
        bytes: VO.bytes,
        source: VO.source
      }
    }
  },
  41651: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      e: () => zO,
      f: () => LO
    });
    const kO = [9];

    function LO(OO) {
      return kO.includes(OO)
    }

    function zO(OO) {
      return null !== OO && OO >= 3 && OO < kO[0]
    }
  },
  64987: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      HOLD_TIMEOUT_MS: () => HO,
      ReplayViewer: () => hO
    });
    var kO = EO(11939),
      LO = EO(41655),
      zO = EO(41651),
      nO = EO(6723),
      dO = EO(7266),
      BO = EO(53999);
    const HO = 1e4,
      QO = new Set(["fV"]);
    class hO {
      constructor(OO) {
        var yO;
        this.deps = OO, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (yO = OO.now) && void 0 !== yO ? yO : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== dO.sd.None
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
        return this.cropping ? kO.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(OO, yO) {
        var EO, zO, nO, BO;
        const {
          client: HO
        } = this.deps;
        if (!this.playback) {
          if (!HO.setPlayback(!0)) throw new Error(kO.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const QO = this.epoch;
        let hO;
        try {
          var VO;
          hO = await HO.open(OO, (() => (0, LO.d)(OO, yO)), null !== (VO = yO.followEntityId) && void 0 !== VO ? VO : null)
        } finally {
          this.loadingOpens--
        }
        if (QO !== this.epoch && "reloading" !== hO) throw new Error(kO.c.coreStopped.text);
        if ("opening" !== hO) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const OO = function(OO) {
            switch (OO) {
              case "reloading":
                return null;
              case "stopped":
              case dO.id.ModuleTrap:
                return kO.c.coreStopped;
              case dO.id.ModuleLoad:
                return kO.c.viewerLoadFailed;
              case dO.id.TooLarge:
                return kO.c.cantOpen
            }
          }(hO);
          if (null === OO) return;
          throw new Error(OO.text)
        }
        return this.rejectSave(new Error(kO.c.saveClosed.text)), this.fileName = null !== (EO = null !== (zO = yO.fileName) && void 0 !== zO ? zO : null === (nO = yO.fileHandle) || void 0 === nO ? void 0 : nO.name) && void 0 !== EO ? EO : null, this.fileHandle = null !== (BO = yO.fileHandle) && void 0 !== BO ? BO : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((OO, yO) => {
          this.pendingOpen = {
            resolve: OO,
            reject: yO
          }
        }))
      }
      play() {
        this.holds.has("fV") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("fV")
      }
      seek(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const EO = this.lastView;
        null !== EO && (yO || OO < EO.xh) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(OO, yO)
      }
      setSpeed(OO) {
        this.deps.client.setSpeed(OO)
      }
      setCameraMode(OO) {
        this.deps.client.setCameraMode(OO)
      }
      cycleCameraMode() {
        const OO = this.lastView;
        null !== OO && OO.state !== dO.sd.None && this.setCameraMode(BO.d[(BO.d.indexOf(OO.cameraMode) + 1) % BO.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(OO) {
        this.edited(this.deps.client.setKeyframe(OO))
      }
      moveKeyframe(OO, yO) {
        this.edited(this.deps.client.moveKeyframe(OO, yO))
      }
      deleteKeyframes(OO, yO) {
        this.edited(this.deps.client.deleteKeyframes(OO, yO))
      }
      setMark(OO) {
        this.edited(this.deps.client.setMark(OO))
      }
      crop(OO, yO) {
        return !(yO <= OO) && (null !== this.pendingSave ? (this.deps.notify(kO.c.saveBusy), !1) : !!this.deps.client.crop(OO, yO) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(kO.c.saveBusy.text)) : new Promise(((OO, yO) => {
          const EO = {
            resolve: OO,
            reject: yO
          };
          this.pendingSave = EO, this.editsAtSave = this.edits, this.deps.client.save((0, BO.f)()).then((OO => {
            this.pendingSave === EO && this.saveStarted(OO)
          }), (OO => {
            this.pendingSave === EO && this.rejectSave(OO instanceof Error ? OO : new Error(String(OO)))
          }))
        }))
      }
      saveStarted(OO) {
        switch (OO) {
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
      markSaved(OO, yO) {
        var EO, kO;
        this.fileHandle = OO, this.fileName = null !== (EO = null !== (kO = null === OO || void 0 === OO ? void 0 : OO.name) && void 0 !== kO ? kO : yO) && void 0 !== EO ? EO : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(kO.c.coreStopped.text)), this.rejectSave(new Error(kO.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var OO, yO, EO;
        const kO = this.deps.client.view(),
          LO = kO !== this.lastView;
        this.lastView = kO, this.opening && null !== kO && kO.state !== dO.sd.None && kO.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, nO.g)()), this.cropAsked ? (this.cropAsked = !1, null !== kO && kO.state === dO.sd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== kO && kO.state !== dO.sd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const zO = 0 === this.settleFrames && 0 === (null !== (OO = null === (yO = (EO = this.deps).meshPending) || void 0 === yO ? void 0 : yO.call(EO)) && void 0 !== OO ? OO : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && zO && this.release("opening"), this.holds.has("seek") && zO && this.release("seek"), this.holds.has("crop") && !this.cropRunning && zO && this.release("crop");
        const BO = this.now();
        for (const [nO, dO] of this.holds) !QO.has(nO) && BO - dO >= HO && this.release(nO);
        this.saveRefused && !this.cropping && this.saveFailed(!1), LO && this.deps.onChange()
      }
      cropped() {
        (0, nO.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(OO) {
        switch (OO.reason) {
          case dO.id.TooLarge:
            break;
          case dO.id.Open:
          case dO.id.NothingStaged: {
            this.opening = !1, this.release("opening");
            const yO = (0, zO.e)(OO.version) ? kO.c.replayTooOld : kO.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(yO), this.settleOpen(new Error(yO.text));
            break
          }
          case dO.id.Crop:
            if (OO.code === dO.hd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(kO.c.cropFailed);
            break;
          case dO.id.ModuleTrap:
          case dO.id.ModuleLoad:
          case dO.id.Port:
            this.moduleEnded(OO.reason === dO.id.ModuleTrap ? kO.c.coreStopped : kO.c.cantOpen);
            break;
          case dO.id.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${OO.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(OO) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(OO), this.settleOpen(new Error(OO.text))
      }
      saveDone(OO) {
        const yO = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === yO || void 0 === yO || yO.resolve(OO)
      }
      saveFailed(OO) {
        this.rejectSave(new Error(OO ? kO.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(OO) {
        OO && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(kO.c.cropBusy.text)) : this.deps.notify(kO.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(OO) {
        const yO = this.pendingOpen;
        this.pendingOpen = null, null === OO ? null === yO || void 0 === yO || yO.resolve() : null === yO || void 0 === yO || yO.reject(OO)
      }
      rejectSave(OO) {
        const yO = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === yO || void 0 === yO || yO.reject(OO)
      }
      hold(OO) {
        const yO = 0 === this.holds.size;
        this.holds.set(OO, this.now()), yO && this.deps.setHoldDraws(!0)
      }
      release(OO) {
        this.holds.delete(OO) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);