export const id = 88;
export const ids = [88];
export const modules = {
  42757: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU,
      g: () => AU
    });
    var nU = eU(783),
      FU = eU(32),
      OU = eU(13204);
    const pU = "replayFileKeptForReload",
      KU = "replayFileKeptForReloadAt",
      TU = "replayFileKeptForReloadTab",
      wU = 3e5,
      qU = 5e3;
    async function uU(UU, jU) {
      const eU = Date.now(),
        OU = {
          at: eU,
          bytes: UU,
          source: jU
        },
        wU = await Promise.race([(async () => await FU.d.setItem(KU, eU) && FU.d.setItem(pU, OU))(), (0, nU.L)(qU).then((() => !1))]);
      wU || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const uU = {
        at: eU,
        Wu: wU
      };
      FU.h.setItem(TU, uU)
    }
    async function AU() {
      var UU;
      const jU = FU.h.getItem(TU);
      null !== jU && FU.h.removeItem(TU);
      const eU = Date.now(),
        nU = await FU.d.getItem(KU),
        qU = null !== jU && eU - jU.at <= wU,
        uU = null !== jU && nU === jU.at;
      let AU = null;
      if (null !== nU && (uU || ("number" !== typeof nU || eU - nU > wU)) && (AU = qU && uU && jU.Wu ? await FU.d.getItem(pU) : null, await Promise.all([FU.d.removeItem(KU), FU.d.removeItem(pU)])), !qU) return null;
      if ((null === (UU = AU) || void 0 === UU ? void 0 : UU.at) !== jU.at) throw new Error(OU.c.replayNotKept.text);
      return {
        bytes: AU.bytes,
        source: AU.source
      }
    }
  },
  42755: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      f: () => OU,
      i: () => FU
    });
    const nU = [9];

    function FU(UU) {
      return nU.includes(UU)
    }

    function OU(UU) {
      return null !== UU && UU >= 3 && UU < nU[0]
    }
  },
  66227: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      HOLD_TIMEOUT_MS: () => wU,
      ReplayViewer: () => uU
    });
    var nU = eU(13204),
      FU = eU(42757),
      OU = eU(42755),
      pU = eU(7383),
      KU = eU(7964),
      TU = eU(55659);
    const wU = 1e4,
      qU = new Set(["XA"]);
    class uU {
      constructor(UU) {
        var jU;
        this.deps = UU, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (jU = UU.now) && void 0 !== jU ? jU : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== KU.vd.None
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
        return this.cropping ? nU.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(UU, jU) {
        var eU, OU, pU, TU;
        const {
          client: wU
        } = this.deps;
        if (!this.playback) {
          if (!wU.setPlayback(!0)) throw new Error(nU.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const qU = this.epoch;
        let uU;
        try {
          var AU;
          uU = await wU.open(UU, (() => (0, FU.d)(UU, jU)), null !== (AU = jU.followEntityId) && void 0 !== AU ? AU : null)
        } finally {
          this.loadingOpens--
        }
        if (qU !== this.epoch && "reloading" !== uU) throw new Error(nU.c.coreStopped.text);
        if ("opening" !== uU) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const UU = function(UU) {
            switch (UU) {
              case "reloading":
                return null;
              case "stopped":
              case KU.pd.ModuleTrap:
                return nU.c.coreStopped;
              case KU.pd.ModuleLoad:
                return nU.c.viewerLoadFailed;
              case KU.pd.TooLarge:
                return nU.c.cantOpen
            }
          }(uU);
          if (null === UU) return;
          throw new Error(UU.text)
        }
        return this.rejectSave(new Error(nU.c.saveClosed.text)), this.fileName = null !== (eU = null !== (OU = jU.fileName) && void 0 !== OU ? OU : null === (pU = jU.fileHandle) || void 0 === pU ? void 0 : pU.name) && void 0 !== eU ? eU : null, this.fileHandle = null !== (TU = jU.fileHandle) && void 0 !== TU ? TU : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((UU, jU) => {
          this.pendingOpen = {
            resolve: UU,
            reject: jU
          }
        }))
      }
      play() {
        this.holds.has("XA") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("XA")
      }
      seek(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eU = this.lastView;
        null !== eU && (jU || UU < eU.yu) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(UU, jU)
      }
      setSpeed(UU) {
        this.deps.client.setSpeed(UU)
      }
      setCameraMode(UU) {
        this.deps.client.setCameraMode(UU)
      }
      cycleCameraMode() {
        const UU = this.lastView;
        null !== UU && UU.state !== KU.vd.None && this.setCameraMode(TU.b[(TU.b.indexOf(UU.cameraMode) + 1) % TU.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(UU) {
        this.edited(this.deps.client.setKeyframe(UU))
      }
      moveKeyframe(UU, jU) {
        this.edited(this.deps.client.moveKeyframe(UU, jU))
      }
      deleteKeyframes(UU, jU) {
        this.edited(this.deps.client.deleteKeyframes(UU, jU))
      }
      setMark(UU) {
        this.edited(this.deps.client.setMark(UU))
      }
      crop(UU, jU) {
        return !(jU <= UU) && (null !== this.pendingSave ? (this.deps.notify(nU.c.saveBusy), !1) : !!this.deps.client.crop(UU, jU) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(nU.c.saveBusy.text)) : new Promise(((UU, jU) => {
          const eU = {
            resolve: UU,
            reject: jU
          };
          this.pendingSave = eU, this.editsAtSave = this.edits, this.deps.client.save((0, TU.e)()).then((UU => {
            this.pendingSave === eU && this.saveStarted(UU)
          }), (UU => {
            this.pendingSave === eU && this.rejectSave(UU instanceof Error ? UU : new Error(String(UU)))
          }))
        }))
      }
      saveStarted(UU) {
        switch (UU) {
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
      markSaved(UU, jU) {
        var eU, nU;
        this.fileHandle = UU, this.fileName = null !== (eU = null !== (nU = null === UU || void 0 === UU ? void 0 : UU.name) && void 0 !== nU ? nU : jU) && void 0 !== eU ? eU : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(nU.c.coreStopped.text)), this.rejectSave(new Error(nU.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var UU, jU, eU;
        const nU = this.deps.client.view(),
          FU = nU !== this.lastView;
        this.lastView = nU, this.opening && null !== nU && nU.state !== KU.vd.None && nU.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, pU.g)()), this.cropAsked ? (this.cropAsked = !1, null !== nU && nU.state === KU.vd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== nU && nU.state !== KU.vd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const OU = 0 === this.settleFrames && 0 === (null !== (UU = null === (jU = (eU = this.deps).meshPending) || void 0 === jU ? void 0 : jU.call(eU)) && void 0 !== UU ? UU : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && OU && this.release("opening"), this.holds.has("seek") && OU && this.release("seek"), this.holds.has("crop") && !this.cropRunning && OU && this.release("crop");
        const TU = this.now();
        for (const [pU, KU] of this.holds) !qU.has(pU) && TU - KU >= wU && this.release(pU);
        this.saveRefused && !this.cropping && this.saveFailed(!1), FU && this.deps.onChange()
      }
      cropped() {
        (0, pU.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(UU) {
        switch (UU.reason) {
          case KU.pd.TooLarge:
            break;
          case KU.pd.Open:
          case KU.pd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const jU = (0, OU.f)(UU.version) ? nU.c.replayTooOld : nU.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(jU), this.settleOpen(new Error(jU.text));
            break
          }
          case KU.pd.Crop:
            if (UU.code === KU.md.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(nU.c.cropFailed);
            break;
          case KU.pd.ModuleTrap:
          case KU.pd.ModuleLoad:
          case KU.pd.Port:
            this.moduleEnded(UU.reason === KU.pd.ModuleTrap ? nU.c.coreStopped : nU.c.cantOpen);
            break;
          case KU.pd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${UU.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(UU) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(UU), this.settleOpen(new Error(UU.text))
      }
      saveDone(UU) {
        const jU = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === jU || void 0 === jU || jU.resolve(UU)
      }
      saveFailed(UU) {
        this.rejectSave(new Error(UU ? nU.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(UU) {
        UU && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(nU.c.cropBusy.text)) : this.deps.notify(nU.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(UU) {
        const jU = this.pendingOpen;
        this.pendingOpen = null, null === UU ? null === jU || void 0 === jU || jU.resolve() : null === jU || void 0 === jU || jU.reject(UU)
      }
      rejectSave(UU) {
        const jU = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === jU || void 0 === jU || jU.reject(UU)
      }
      hold(UU) {
        const jU = 0 === this.holds.size;
        this.holds.set(UU, this.now()), jU && this.deps.setHoldDraws(!0)
      }
      release(UU) {
        this.holds.delete(UU) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);