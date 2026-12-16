export const id = 88;
export const ids = [88];
export const modules = {
  42317: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw,
      d: () => ew
    });
    var Fw = Uw(797),
      Dw = Uw(36),
      uw = Uw(12450);
    const jw = "replayFileKeptForReload",
      pw = "replayFileKeptForReloadAt",
      ow = "replayFileKeptForReloadTab",
      Lw = 3e5,
      Kw = 5e3;
    async function tw(ww, Pw) {
      const Uw = Date.now(),
        uw = {
          at: Uw,
          bytes: ww,
          source: Pw
        },
        Lw = await Promise.race([(async () => await Dw.e.setItem(pw, Uw) && Dw.e.setItem(jw, uw))(), (0, Fw.H)(Kw).then((() => !1))]);
      Lw || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const tw = {
        at: Uw,
        Qt: Lw
      };
      Dw.k.setItem(ow, tw)
    }
    async function ew() {
      var ww;
      const Pw = Dw.k.getItem(ow);
      null !== Pw && Dw.k.removeItem(ow);
      const Uw = Date.now(),
        Fw = await Dw.e.getItem(pw),
        Kw = null !== Pw && Uw - Pw.at <= Lw,
        tw = null !== Pw && Fw === Pw.at;
      let ew = null;
      if (null !== Fw && (tw || ("number" !== typeof Fw || Uw - Fw > Lw)) && (ew = Kw && tw && Pw.Qt ? await Dw.e.getItem(jw) : null, await Promise.all([Dw.e.removeItem(pw), Dw.e.removeItem(jw)])), !Kw) return null;
      if ((null === (ww = ew) || void 0 === ww ? void 0 : ww.at) !== Pw.at) throw new Error(uw.d.replayNotKept.text);
      return {
        bytes: ew.bytes,
        source: ew.source
      }
    }
  },
  42308: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw,
      e: () => uw,
      f: () => Dw
    });
    const Fw = [9];

    function Dw(ww) {
      return Fw.includes(ww)
    }

    function uw(ww) {
      return null !== ww && ww >= 3 && ww < Fw[0]
    }
  },
  66043: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      HOLD_TIMEOUT_MS: () => Lw,
      ReplayViewer: () => tw
    });
    var Fw = Uw(12450),
      Dw = Uw(42317),
      uw = Uw(42308),
      jw = Uw(7214),
      pw = Uw(7773),
      ow = Uw(55270);
    const Lw = 1e4,
      Kw = new Set(["me"]);
    class tw {
      constructor(ww) {
        var Pw;
        this.deps = ww, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Pw = ww.now) && void 0 !== Pw ? Pw : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== pw.ed.None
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
        return this.cropping ? Fw.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ww, Pw) {
        var Uw, uw, jw, ow;
        const {
          client: Lw
        } = this.deps;
        if (!this.playback) {
          if (!Lw.setPlayback(!0)) throw new Error(Fw.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Kw = this.epoch;
        let tw;
        try {
          var ew;
          tw = await Lw.open(ww, (() => (0, Dw.c)(ww, Pw)), null !== (ew = Pw.followEntityId) && void 0 !== ew ? ew : null)
        } finally {
          this.loadingOpens--
        }
        if (Kw !== this.epoch && "reloading" !== tw) throw new Error(Fw.d.coreStopped.text);
        if ("opening" !== tw) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ww = function(ww) {
            switch (ww) {
              case "reloading":
                return null;
              case "stopped":
              case pw.Xc.ModuleTrap:
                return Fw.d.coreStopped;
              case pw.Xc.ModuleLoad:
                return Fw.d.viewerLoadFailed;
              case pw.Xc.TooLarge:
                return Fw.d.cantOpen
            }
          }(tw);
          if (null === ww) return;
          throw new Error(ww.text)
        }
        return this.rejectSave(new Error(Fw.d.saveClosed.text)), this.fileName = null !== (Uw = null !== (uw = Pw.fileName) && void 0 !== uw ? uw : null === (jw = Pw.fileHandle) || void 0 === jw ? void 0 : jw.name) && void 0 !== Uw ? Uw : null, this.fileHandle = null !== (ow = Pw.fileHandle) && void 0 !== ow ? ow : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ww, Pw) => {
          this.pendingOpen = {
            resolve: ww,
            reject: Pw
          }
        }))
      }
      play() {
        this.holds.has("me") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("me")
      }
      seek(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Uw = this.lastView;
        null !== Uw && (Pw || ww < Uw.yt) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ww, Pw)
      }
      setSpeed(ww) {
        this.deps.client.setSpeed(ww)
      }
      setCameraMode(ww) {
        this.deps.client.setCameraMode(ww)
      }
      cycleCameraMode() {
        const ww = this.lastView;
        null !== ww && ww.state !== pw.ed.None && this.setCameraMode(ow.b[(ow.b.indexOf(ww.cameraMode) + 1) % ow.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ww) {
        this.edited(this.deps.client.setKeyframe(ww))
      }
      moveKeyframe(ww, Pw) {
        this.edited(this.deps.client.moveKeyframe(ww, Pw))
      }
      deleteKeyframes(ww, Pw) {
        this.edited(this.deps.client.deleteKeyframes(ww, Pw))
      }
      setMark(ww) {
        this.edited(this.deps.client.setMark(ww))
      }
      crop(ww, Pw) {
        return !(Pw <= ww) && (null !== this.pendingSave ? (this.deps.notify(Fw.d.saveBusy), !1) : !!this.deps.client.crop(ww, Pw) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Fw.d.saveBusy.text)) : new Promise(((ww, Pw) => {
          const Uw = {
            resolve: ww,
            reject: Pw
          };
          this.pendingSave = Uw, this.editsAtSave = this.edits, this.deps.client.save((0, ow.f)()).then((ww => {
            this.pendingSave === Uw && this.saveStarted(ww)
          }), (ww => {
            this.pendingSave === Uw && this.rejectSave(ww instanceof Error ? ww : new Error(String(ww)))
          }))
        }))
      }
      saveStarted(ww) {
        switch (ww) {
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
      markSaved(ww, Pw) {
        var Uw, Fw;
        this.fileHandle = ww, this.fileName = null !== (Uw = null !== (Fw = null === ww || void 0 === ww ? void 0 : ww.name) && void 0 !== Fw ? Fw : Pw) && void 0 !== Uw ? Uw : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Fw.d.coreStopped.text)), this.rejectSave(new Error(Fw.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ww, Pw, Uw;
        const Fw = this.deps.client.view(),
          Dw = Fw !== this.lastView;
        this.lastView = Fw, this.opening && null !== Fw && Fw.state !== pw.ed.None && Fw.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, jw.f)()), this.cropAsked ? (this.cropAsked = !1, null !== Fw && Fw.state === pw.ed.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Fw && Fw.state !== pw.ed.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const uw = 0 === this.settleFrames && 0 === (null !== (ww = null === (Pw = (Uw = this.deps).meshPending) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && uw && this.release("opening"), this.holds.has("seek") && uw && this.release("seek"), this.holds.has("crop") && !this.cropRunning && uw && this.release("crop");
        const ow = this.now();
        for (const [jw, pw] of this.holds) !Kw.has(jw) && ow - pw >= Lw && this.release(jw);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Dw && this.deps.onChange()
      }
      cropped() {
        (0, jw.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ww) {
        switch (ww.reason) {
          case pw.Xc.TooLarge:
            break;
          case pw.Xc.Open:
          case pw.Xc.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Pw = (0, uw.e)(ww.version) ? Fw.d.replayTooOld : Fw.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(Pw), this.settleOpen(new Error(Pw.text));
            break
          }
          case pw.Xc.Crop:
            if (ww.code === pw.Wc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Fw.d.cropFailed);
            break;
          case pw.Xc.ModuleTrap:
          case pw.Xc.ModuleLoad:
          case pw.Xc.Port:
            this.moduleEnded(ww.reason === pw.Xc.ModuleTrap ? Fw.d.coreStopped : Fw.d.cantOpen);
            break;
          case pw.Xc.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ww.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ww) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ww), this.settleOpen(new Error(ww.text))
      }
      saveDone(ww) {
        const Pw = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Pw || void 0 === Pw || Pw.resolve(ww)
      }
      saveFailed(ww) {
        this.rejectSave(new Error(ww ? Fw.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ww) {
        ww && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Fw.d.cropBusy.text)) : this.deps.notify(Fw.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ww) {
        const Pw = this.pendingOpen;
        this.pendingOpen = null, null === ww ? null === Pw || void 0 === Pw || Pw.resolve() : null === Pw || void 0 === Pw || Pw.reject(ww)
      }
      rejectSave(ww) {
        const Pw = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Pw || void 0 === Pw || Pw.reject(ww)
      }
      hold(ww) {
        const Pw = 0 === this.holds.size;
        this.holds.set(ww, this.now()), Pw && this.deps.setHoldDraws(!0)
      }
      release(ww) {
        this.holds.delete(ww) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);