export const id = 88;
export const ids = [88];
export const modules = {
  42567: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      e: () => Ck
    });
    var rk = jk(776),
      Yk = jk(39),
      Qk = jk(12916);
    const wk = "replayFileKeptForReload",
      Tk = "replayFileKeptForReloadAt",
      ck = "replayFileKeptForReloadTab",
      yk = 3e5,
      Uk = 5e3;
    async function Ak(kk, Rk) {
      const jk = Date.now(),
        Qk = {
          at: jk,
          bytes: kk,
          source: Rk
        },
        yk = await Promise.race([(async () => await Yk.g.setItem(Tk, jk) && Yk.g.setItem(wk, Qk))(), (0, rk.F)(Uk).then((() => !1))]);
      yk || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Ak = {
        at: jk,
        DA: yk
      };
      Yk.m.setItem(ck, Ak)
    }
    async function Ck() {
      var kk;
      const Rk = Yk.m.getItem(ck);
      null !== Rk && Yk.m.removeItem(ck);
      const jk = Date.now(),
        rk = await Yk.g.getItem(Tk),
        Uk = null !== Rk && jk - Rk.at <= yk,
        Ak = null !== Rk && rk === Rk.at;
      let Ck = null;
      if (null !== rk && (Ak || ("number" !== typeof rk || jk - rk > yk)) && (Ck = Uk && Ak && Rk.DA ? await Yk.g.getItem(wk) : null, await Promise.all([Yk.g.removeItem(Tk), Yk.g.removeItem(wk)])), !Uk) return null;
      if ((null === (kk = Ck) || void 0 === kk ? void 0 : kk.at) !== Rk.at) throw new Error(Qk.b.replayNotKept.text);
      return {
        bytes: Ck.bytes,
        source: Ck.source
      }
    }
  },
  42563: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      e: () => Qk,
      i: () => Yk
    });
    const rk = [9];

    function Yk(kk) {
      return rk.includes(kk)
    }

    function Qk(kk) {
      return null !== kk && kk >= 3 && kk < rk[0]
    }
  },
  66011: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      HOLD_TIMEOUT_MS: () => yk,
      ReplayViewer: () => Ak
    });
    var rk = jk(12916),
      Yk = jk(42567),
      Qk = jk(42563),
      wk = jk(7264),
      Tk = jk(7800),
      ck = jk(55194);
    const yk = 1e4,
      Uk = new Set(["ZC"]);
    class Ak {
      constructor(kk) {
        var Rk;
        this.deps = kk, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Rk = kk.now) && void 0 !== Rk ? Rk : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Tk.kd.None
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
        return this.cropping ? rk.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(kk, Rk) {
        var jk, Qk, wk, ck;
        const {
          client: yk
        } = this.deps;
        if (!this.playback) {
          if (!yk.setPlayback(!0)) throw new Error(rk.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Uk = this.epoch;
        let Ak;
        try {
          var Ck;
          Ak = await yk.open(kk, (() => (0, Yk.c)(kk, Rk)), null !== (Ck = Rk.followEntityId) && void 0 !== Ck ? Ck : null)
        } finally {
          this.loadingOpens--
        }
        if (Uk !== this.epoch && "reloading" !== Ak) throw new Error(rk.b.coreStopped.text);
        if ("opening" !== Ak) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const kk = function(kk) {
            switch (kk) {
              case "reloading":
                return null;
              case "stopped":
              case Tk.ad.ModuleTrap:
                return rk.b.coreStopped;
              case Tk.ad.ModuleLoad:
                return rk.b.viewerLoadFailed;
              case Tk.ad.TooLarge:
                return rk.b.cantOpen
            }
          }(Ak);
          if (null === kk) return;
          throw new Error(kk.text)
        }
        return this.rejectSave(new Error(rk.b.saveClosed.text)), this.fileName = null !== (jk = null !== (Qk = Rk.fileName) && void 0 !== Qk ? Qk : null === (wk = Rk.fileHandle) || void 0 === wk ? void 0 : wk.name) && void 0 !== jk ? jk : null, this.fileHandle = null !== (ck = Rk.fileHandle) && void 0 !== ck ? ck : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((kk, Rk) => {
          this.pendingOpen = {
            resolve: kk,
            reject: Rk
          }
        }))
      }
      play() {
        this.holds.has("ZC") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("ZC")
      }
      seek(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const jk = this.lastView;
        null !== jk && (Rk || kk < jk.vA) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(kk, Rk)
      }
      setSpeed(kk) {
        this.deps.client.setSpeed(kk)
      }
      setCameraMode(kk) {
        this.deps.client.setCameraMode(kk)
      }
      cycleCameraMode() {
        const kk = this.lastView;
        null !== kk && kk.state !== Tk.kd.None && this.setCameraMode(ck.e[(ck.e.indexOf(kk.cameraMode) + 1) % ck.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(kk) {
        this.edited(this.deps.client.setKeyframe(kk))
      }
      moveKeyframe(kk, Rk) {
        this.edited(this.deps.client.moveKeyframe(kk, Rk))
      }
      deleteKeyframes(kk, Rk) {
        this.edited(this.deps.client.deleteKeyframes(kk, Rk))
      }
      setMark(kk) {
        this.edited(this.deps.client.setMark(kk))
      }
      crop(kk, Rk) {
        return !(Rk <= kk) && (null !== this.pendingSave ? (this.deps.notify(rk.b.saveBusy), !1) : !!this.deps.client.crop(kk, Rk) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(rk.b.saveBusy.text)) : new Promise(((kk, Rk) => {
          const jk = {
            resolve: kk,
            reject: Rk
          };
          this.pendingSave = jk, this.editsAtSave = this.edits, this.deps.client.save((0, ck.g)()).then((kk => {
            this.pendingSave === jk && this.saveStarted(kk)
          }), (kk => {
            this.pendingSave === jk && this.rejectSave(kk instanceof Error ? kk : new Error(String(kk)))
          }))
        }))
      }
      saveStarted(kk) {
        switch (kk) {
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
      markSaved(kk, Rk) {
        var jk, rk;
        this.fileHandle = kk, this.fileName = null !== (jk = null !== (rk = null === kk || void 0 === kk ? void 0 : kk.name) && void 0 !== rk ? rk : Rk) && void 0 !== jk ? jk : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(rk.b.coreStopped.text)), this.rejectSave(new Error(rk.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var kk, Rk, jk;
        const rk = this.deps.client.view(),
          Yk = rk !== this.lastView;
        this.lastView = rk, this.opening && null !== rk && rk.state !== Tk.kd.None && rk.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, wk.d)()), this.cropAsked ? (this.cropAsked = !1, null !== rk && rk.state === Tk.kd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== rk && rk.state !== Tk.kd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Qk = 0 === this.settleFrames && 0 === (null !== (kk = null === (Rk = (jk = this.deps).meshPending) || void 0 === Rk ? void 0 : Rk.call(jk)) && void 0 !== kk ? kk : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Qk && this.release("opening"), this.holds.has("seek") && Qk && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Qk && this.release("crop");
        const ck = this.now();
        for (const [wk, Tk] of this.holds) !Uk.has(wk) && ck - Tk >= yk && this.release(wk);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Yk && this.deps.onChange()
      }
      cropped() {
        (0, wk.d)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(kk) {
        switch (kk.reason) {
          case Tk.ad.TooLarge:
            break;
          case Tk.ad.Open:
          case Tk.ad.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Rk = (0, Qk.e)(kk.version) ? rk.b.replayTooOld : rk.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(Rk), this.settleOpen(new Error(Rk.text));
            break
          }
          case Tk.ad.Crop:
            if (kk.code === Tk.$c.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(rk.b.cropFailed);
            break;
          case Tk.ad.ModuleTrap:
          case Tk.ad.ModuleLoad:
          case Tk.ad.Port:
            this.moduleEnded(kk.reason === Tk.ad.ModuleTrap ? rk.b.coreStopped : rk.b.cantOpen);
            break;
          case Tk.ad.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${kk.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(kk) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(kk), this.settleOpen(new Error(kk.text))
      }
      saveDone(kk) {
        const Rk = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Rk || void 0 === Rk || Rk.resolve(kk)
      }
      saveFailed(kk) {
        this.rejectSave(new Error(kk ? rk.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(kk) {
        kk && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(rk.b.cropBusy.text)) : this.deps.notify(rk.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(kk) {
        const Rk = this.pendingOpen;
        this.pendingOpen = null, null === kk ? null === Rk || void 0 === Rk || Rk.resolve() : null === Rk || void 0 === Rk || Rk.reject(kk)
      }
      rejectSave(kk) {
        const Rk = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Rk || void 0 === Rk || Rk.reject(kk)
      }
      hold(kk) {
        const Rk = 0 === this.holds.size;
        this.holds.set(kk, this.now()), Rk && this.deps.setHoldDraws(!0)
      }
      release(kk) {
        this.holds.delete(kk) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);