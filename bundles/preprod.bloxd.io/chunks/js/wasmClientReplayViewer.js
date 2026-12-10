export const id = 83;
export const ids = [83];
export const modules = {
  40774: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => nr,
      g: () => Sr
    });
    var mr = or(699),
      xr = or(37),
      Vr = or(11536);
    const Zr = "replayFileKeptForReload",
      dr = "replayFileKeptForReloadAt",
      Rr = "replayFileKeptForReloadTab",
      gr = 3e5,
      Xr = 5e3;
    async function nr(rr, Wr) {
      const or = Date.now(),
        Vr = {
          at: or,
          bytes: rr,
          source: Wr
        },
        gr = await Promise.race([(async () => await xr.f.setItem(dr, or) && xr.f.setItem(Zr, Vr))(), (0, mr.L)(Xr).then((() => !1))]);
      gr || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const nr = {
        at: or,
        pn: gr
      };
      xr.j.setItem(Rr, nr)
    }
    async function Sr() {
      var rr;
      const Wr = xr.j.getItem(Rr);
      null !== Wr && xr.j.removeItem(Rr);
      const or = Date.now(),
        mr = await xr.f.getItem(dr),
        Xr = null !== Wr && or - Wr.at <= gr,
        nr = null !== Wr && mr === Wr.at;
      let Sr = null;
      if (null !== mr && (nr || ("number" !== typeof mr || or - mr > gr)) && (Sr = Xr && nr && Wr.pn ? await xr.f.getItem(Zr) : null, await Promise.all([xr.f.removeItem(dr), xr.f.removeItem(Zr)])), !Xr) return null;
      if ((null === (rr = Sr) || void 0 === rr ? void 0 : rr.at) !== Wr.at) throw new Error(Vr.c.replayNotKept.text);
      return {
        bytes: Sr.bytes,
        source: Sr.source
      }
    }
  },
  40765: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      i: () => Vr,
      k: () => xr
    });
    const mr = [9];

    function xr(rr) {
      return mr.includes(rr)
    }

    function Vr(rr) {
      return null !== rr && rr >= 3 && rr < mr[0]
    }
  },
  63745: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      HOLD_TIMEOUT_MS: () => gr,
      ReplayViewer: () => nr
    });
    var mr = or(11536),
      xr = or(40774),
      Vr = or(40765),
      Zr = or(6445),
      dr = or(6995),
      Rr = or(52831);
    const gr = 1e4,
      Xr = new Set(["vS"]);
    class nr {
      constructor(rr) {
        var Wr;
        this.deps = rr, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Wr = rr.now) && void 0 !== Wr ? Wr : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== dr.yd.None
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
        return this.cropping ? mr.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(rr, Wr) {
        var or, Vr, Zr, Rr;
        const {
          client: gr
        } = this.deps;
        if (!this.playback) {
          if (!gr.setPlayback(!0)) throw new Error(mr.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Xr = this.epoch;
        let nr;
        try {
          nr = await gr.open(rr, (() => (0, xr.e)(rr, Wr)))
        } finally {
          this.loadingOpens--
        }
        if (Xr !== this.epoch && "reloading" !== nr) throw new Error(mr.c.coreStopped.text);
        if ("opening" !== nr) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const rr = function(rr) {
            switch (rr) {
              case "reloading":
                return null;
              case "stopped":
              case dr.pd.ModuleTrap:
                return mr.c.coreStopped;
              case dr.pd.ModuleLoad:
                return mr.c.viewerLoadFailed;
              case dr.pd.TooLarge:
                return mr.c.cantOpen
            }
          }(nr);
          if (null === rr) return;
          throw new Error(rr.text)
        }
        return this.rejectSave(new Error(mr.c.saveClosed.text)), this.fileName = null !== (or = null !== (Vr = Wr.fileName) && void 0 !== Vr ? Vr : null === (Zr = Wr.fileHandle) || void 0 === Zr ? void 0 : Zr.name) && void 0 !== or ? or : null, this.fileHandle = null !== (Rr = Wr.fileHandle) && void 0 !== Rr ? Rr : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((rr, Wr) => {
          this.pendingOpen = {
            resolve: rr,
            reject: Wr
          }
        }))
      }
      play() {
        this.holds.has("vS") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("vS")
      }
      seek(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const or = this.lastView;
        null !== or && (Wr || rr < or.yn) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(rr, Wr)
      }
      setSpeed(rr) {
        this.deps.client.setSpeed(rr)
      }
      setCameraMode(rr) {
        this.deps.client.setCameraMode(rr)
      }
      cycleCameraMode() {
        const rr = this.lastView;
        null !== rr && rr.state !== dr.yd.None && this.setCameraMode(Rr.e[(Rr.e.indexOf(rr.cameraMode) + 1) % Rr.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(rr) {
        this.edited(this.deps.client.setKeyframe(rr))
      }
      moveKeyframe(rr, Wr) {
        this.edited(this.deps.client.moveKeyframe(rr, Wr))
      }
      deleteKeyframes(rr, Wr) {
        this.edited(this.deps.client.deleteKeyframes(rr, Wr))
      }
      setMark(rr) {
        this.edited(this.deps.client.setMark(rr))
      }
      crop(rr, Wr) {
        return !(Wr <= rr) && (null !== this.pendingSave ? (this.deps.notify(mr.c.saveBusy), !1) : !!this.deps.client.crop(rr, Wr) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(mr.c.saveBusy.text)) : new Promise(((rr, Wr) => {
          const or = {
            resolve: rr,
            reject: Wr
          };
          this.pendingSave = or, this.editsAtSave = this.edits, this.deps.client.save((0, Rr.f)()).then((rr => {
            this.pendingSave === or && this.saveStarted(rr)
          }), (rr => {
            this.pendingSave === or && this.rejectSave(rr instanceof Error ? rr : new Error(String(rr)))
          }))
        }))
      }
      saveStarted(rr) {
        switch (rr) {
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
      markSaved(rr, Wr) {
        var or, mr;
        this.fileHandle = rr, this.fileName = null !== (or = null !== (mr = null === rr || void 0 === rr ? void 0 : rr.name) && void 0 !== mr ? mr : Wr) && void 0 !== or ? or : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(mr.c.coreStopped.text)), this.rejectSave(new Error(mr.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var rr, Wr, or;
        const mr = this.deps.client.view(),
          xr = mr !== this.lastView;
        this.lastView = mr, this.opening && null !== mr && mr.state !== dr.yd.None && mr.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Zr.e)()), this.cropAsked ? (this.cropAsked = !1, null !== mr && mr.state === dr.yd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== mr && mr.state !== dr.yd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Vr = 0 === this.settleFrames && 0 === (null !== (rr = null === (Wr = (or = this.deps).meshPending) || void 0 === Wr ? void 0 : Wr.call(or)) && void 0 !== rr ? rr : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Vr && this.release("opening"), this.holds.has("seek") && Vr && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Vr && this.release("crop");
        const Rr = this.now();
        for (const [Zr, dr] of this.holds) !Xr.has(Zr) && Rr - dr >= gr && this.release(Zr);
        this.saveRefused && !this.cropping && this.saveFailed(!1), xr && this.deps.onChange()
      }
      cropped() {
        (0, Zr.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(rr) {
        switch (rr.reason) {
          case dr.pd.TooLarge:
            break;
          case dr.pd.Open:
          case dr.pd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Wr = (0, Vr.i)(rr.version) ? mr.c.replayTooOld : mr.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(Wr), this.settleOpen(new Error(Wr.text));
            break
          }
          case dr.pd.Crop:
            if (rr.code === dr.od.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(mr.c.cropFailed);
            break;
          case dr.pd.ModuleTrap:
          case dr.pd.ModuleLoad:
          case dr.pd.Port:
            this.moduleEnded(rr.reason === dr.pd.ModuleTrap ? mr.c.coreStopped : mr.c.cantOpen);
            break;
          case dr.pd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${rr.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(rr) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(rr), this.settleOpen(new Error(rr.text))
      }
      saveDone(rr) {
        const Wr = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Wr || void 0 === Wr || Wr.resolve(rr)
      }
      saveFailed(rr) {
        this.rejectSave(new Error(rr ? mr.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(rr) {
        rr && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(mr.c.cropBusy.text)) : this.deps.notify(mr.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(rr) {
        const Wr = this.pendingOpen;
        this.pendingOpen = null, null === rr ? null === Wr || void 0 === Wr || Wr.resolve() : null === Wr || void 0 === Wr || Wr.reject(rr)
      }
      rejectSave(rr) {
        const Wr = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Wr || void 0 === Wr || Wr.reject(rr)
      }
      hold(rr) {
        const Wr = 0 === this.holds.size;
        this.holds.set(rr, this.now()), Wr && this.deps.setHoldDraws(!0)
      }
      release(rr) {
        this.holds.delete(rr) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);