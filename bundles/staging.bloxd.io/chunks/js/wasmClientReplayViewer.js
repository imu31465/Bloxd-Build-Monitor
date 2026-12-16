export const id = 88;
export const ids = [88];
export const modules = {
  42767: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      e: () => kI
    });
    var pI = iI(784),
      rI = iI(32),
      mI = iI(12644);
    const EI = "replayFileKeptForReload",
      gI = "replayFileKeptForReloadAt",
      wI = "replayFileKeptForReloadTab",
      MI = 3e5,
      uI = 5e3;
    async function xI(II, JI) {
      const iI = Date.now(),
        mI = {
          at: iI,
          bytes: II,
          source: JI
        },
        MI = await Promise.race([(async () => await rI.d.setItem(gI, iI) && rI.d.setItem(EI, mI))(), (0, pI.L)(uI).then((() => !1))]);
      MI || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const xI = {
        at: iI,
        Px: MI
      };
      rI.k.setItem(wI, xI)
    }
    async function kI() {
      var II;
      const JI = rI.k.getItem(wI);
      null !== JI && rI.k.removeItem(wI);
      const iI = Date.now(),
        pI = await rI.d.getItem(gI),
        uI = null !== JI && iI - JI.at <= MI,
        xI = null !== JI && pI === JI.at;
      let kI = null;
      if (null !== pI && (xI || ("number" !== typeof pI || iI - pI > MI)) && (kI = uI && xI && JI.Px ? await rI.d.getItem(EI) : null, await Promise.all([rI.d.removeItem(gI), rI.d.removeItem(EI)])), !uI) return null;
      if ((null === (II = kI) || void 0 === II ? void 0 : II.at) !== JI.at) throw new Error(mI.b.replayNotKept.text);
      return {
        bytes: kI.bytes,
        source: kI.source
      }
    }
  },
  42762: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      d: () => mI,
      e: () => rI
    });
    const pI = [9];

    function rI(II) {
      return pI.includes(II)
    }

    function mI(II) {
      return null !== II && II >= 3 && II < pI[0]
    }
  },
  66616: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      HOLD_TIMEOUT_MS: () => MI,
      ReplayViewer: () => xI
    });
    var pI = iI(12644),
      rI = iI(42767),
      mI = iI(42762),
      EI = iI(7295),
      gI = iI(7856),
      wI = iI(56024);
    const MI = 1e4,
      uI = new Set(["jk"]);
    class xI {
      constructor(II) {
        var JI;
        this.deps = II, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (JI = II.now) && void 0 !== JI ? JI : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== gI.vd.None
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
        return this.cropping ? pI.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(II, JI) {
        var iI, mI, EI, wI;
        const {
          client: MI
        } = this.deps;
        if (!this.playback) {
          if (!MI.setPlayback(!0)) throw new Error(pI.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const uI = this.epoch;
        let xI;
        try {
          var kI;
          xI = await MI.open(II, (() => (0, rI.c)(II, JI)), null !== (kI = JI.followEntityId) && void 0 !== kI ? kI : null)
        } finally {
          this.loadingOpens--
        }
        if (uI !== this.epoch && "reloading" !== xI) throw new Error(pI.b.coreStopped.text);
        if ("opening" !== xI) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const II = function(II) {
            switch (II) {
              case "reloading":
                return null;
              case "stopped":
              case gI.md.ModuleTrap:
                return pI.b.coreStopped;
              case gI.md.ModuleLoad:
                return pI.b.viewerLoadFailed;
              case gI.md.TooLarge:
                return pI.b.cantOpen
            }
          }(xI);
          if (null === II) return;
          throw new Error(II.text)
        }
        return this.rejectSave(new Error(pI.b.saveClosed.text)), this.fileName = null !== (iI = null !== (mI = JI.fileName) && void 0 !== mI ? mI : null === (EI = JI.fileHandle) || void 0 === EI ? void 0 : EI.name) && void 0 !== iI ? iI : null, this.fileHandle = null !== (wI = JI.fileHandle) && void 0 !== wI ? wI : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((II, JI) => {
          this.pendingOpen = {
            resolve: II,
            reject: JI
          }
        }))
      }
      play() {
        this.holds.has("jk") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("jk")
      }
      seek(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iI = this.lastView;
        null !== iI && (JI || II < iI.Tx) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(II, JI)
      }
      setSpeed(II) {
        this.deps.client.setSpeed(II)
      }
      setCameraMode(II) {
        this.deps.client.setCameraMode(II)
      }
      cycleCameraMode() {
        const II = this.lastView;
        null !== II && II.state !== gI.vd.None && this.setCameraMode(wI.d[(wI.d.indexOf(II.cameraMode) + 1) % wI.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(II) {
        this.edited(this.deps.client.setKeyframe(II))
      }
      moveKeyframe(II, JI) {
        this.edited(this.deps.client.moveKeyframe(II, JI))
      }
      deleteKeyframes(II, JI) {
        this.edited(this.deps.client.deleteKeyframes(II, JI))
      }
      setMark(II) {
        this.edited(this.deps.client.setMark(II))
      }
      crop(II, JI) {
        return !(JI <= II) && (null !== this.pendingSave ? (this.deps.notify(pI.b.saveBusy), !1) : !!this.deps.client.crop(II, JI) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(pI.b.saveBusy.text)) : new Promise(((II, JI) => {
          const iI = {
            resolve: II,
            reject: JI
          };
          this.pendingSave = iI, this.editsAtSave = this.edits, this.deps.client.save((0, wI.h)()).then((II => {
            this.pendingSave === iI && this.saveStarted(II)
          }), (II => {
            this.pendingSave === iI && this.rejectSave(II instanceof Error ? II : new Error(String(II)))
          }))
        }))
      }
      saveStarted(II) {
        switch (II) {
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
      markSaved(II, JI) {
        var iI, pI;
        this.fileHandle = II, this.fileName = null !== (iI = null !== (pI = null === II || void 0 === II ? void 0 : II.name) && void 0 !== pI ? pI : JI) && void 0 !== iI ? iI : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(pI.b.coreStopped.text)), this.rejectSave(new Error(pI.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var II, JI, iI;
        const pI = this.deps.client.view(),
          rI = pI !== this.lastView;
        this.lastView = pI, this.opening && null !== pI && pI.state !== gI.vd.None && pI.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, EI.f)()), this.cropAsked ? (this.cropAsked = !1, null !== pI && pI.state === gI.vd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== pI && pI.state !== gI.vd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const mI = 0 === this.settleFrames && 0 === (null !== (II = null === (JI = (iI = this.deps).meshPending) || void 0 === JI ? void 0 : JI.call(iI)) && void 0 !== II ? II : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && mI && this.release("opening"), this.holds.has("seek") && mI && this.release("seek"), this.holds.has("crop") && !this.cropRunning && mI && this.release("crop");
        const wI = this.now();
        for (const [EI, gI] of this.holds) !uI.has(EI) && wI - gI >= MI && this.release(EI);
        this.saveRefused && !this.cropping && this.saveFailed(!1), rI && this.deps.onChange()
      }
      cropped() {
        (0, EI.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(II) {
        switch (II.reason) {
          case gI.md.TooLarge:
            break;
          case gI.md.Open:
          case gI.md.NothingStaged: {
            this.opening = !1, this.release("opening");
            const JI = (0, mI.d)(II.version) ? pI.b.replayTooOld : pI.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(JI), this.settleOpen(new Error(JI.text));
            break
          }
          case gI.md.Crop:
            if (II.code === gI.kd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(pI.b.cropFailed);
            break;
          case gI.md.ModuleTrap:
          case gI.md.ModuleLoad:
          case gI.md.Port:
            this.moduleEnded(II.reason === gI.md.ModuleTrap ? pI.b.coreStopped : pI.b.cantOpen);
            break;
          case gI.md.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${II.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(II) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(II), this.settleOpen(new Error(II.text))
      }
      saveDone(II) {
        const JI = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === JI || void 0 === JI || JI.resolve(II)
      }
      saveFailed(II) {
        this.rejectSave(new Error(II ? pI.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(II) {
        II && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(pI.b.cropBusy.text)) : this.deps.notify(pI.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(II) {
        const JI = this.pendingOpen;
        this.pendingOpen = null, null === II ? null === JI || void 0 === JI || JI.resolve() : null === JI || void 0 === JI || JI.reject(II)
      }
      rejectSave(II) {
        const JI = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === JI || void 0 === JI || JI.reject(II)
      }
      hold(II) {
        const JI = 0 === this.holds.size;
        this.holds.set(II, this.now()), JI && this.deps.setHoldDraws(!0)
      }
      release(II) {
        this.holds.delete(II) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);