export const id = 83;
export const ids = [83];
export const modules = {
  40778: (ff, tf, If) => {
    If.d(tf, {
      e: () => Df,
      g: () => zf
    });
    var bf = If(730),
      ef = If(36),
      Lf = If(11505);
    const nf = "replayFileKeptForReload",
      Ef = "replayFileKeptForReloadAt",
      af = "replayFileKeptForReloadTab",
      df = 3e5,
      sf = 5e3;
    async function Df(ff, tf) {
      const If = Date.now(),
        Lf = {
          at: If,
          bytes: ff,
          source: tf
        },
        df = await Promise.race([(async () => await ef.h.setItem(Ef, If) && ef.h.setItem(nf, Lf))(), (0, bf.J)(sf).then((() => !1))]);
      df || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Df = {
        at: If,
        ls: df
      };
      ef.m.setItem(af, Df)
    }
    async function zf() {
      var ff;
      const tf = ef.m.getItem(af);
      null !== tf && ef.m.removeItem(af);
      const If = Date.now(),
        bf = await ef.h.getItem(Ef),
        sf = null !== tf && If - tf.at <= df,
        Df = null !== tf && bf === tf.at;
      let zf = null;
      if (null !== bf && (Df || ("number" !== typeof bf || If - bf > df)) && (zf = sf && Df && tf.ls ? await ef.h.getItem(nf) : null, await Promise.all([ef.h.removeItem(Ef), ef.h.removeItem(nf)])), !sf) return null;
      if ((null === (ff = zf) || void 0 === ff ? void 0 : ff.at) !== tf.at) throw new Error(Lf.c.replayNotKept.text);
      return {
        bytes: zf.bytes,
        source: zf.source
      }
    }
  },
  40776: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf,
      h: () => Lf,
      k: () => ef
    });
    const bf = [9];

    function ef(ff) {
      return bf.includes(ff)
    }

    function Lf(ff) {
      return null !== ff && ff >= 3 && ff < bf[0]
    }
  },
  63942: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      HOLD_TIMEOUT_MS: () => df,
      ReplayViewer: () => Df
    });
    var bf = If(11505),
      ef = If(40778),
      Lf = If(40776),
      nf = If(6460),
      Ef = If(6959),
      af = If(52834);
    const df = 1e4,
      sf = new Set(["yD"]);
    class Df {
      constructor(ff) {
        var tf;
        this.deps = ff, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (tf = ff.now) && void 0 !== tf ? tf : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Ef.hd.None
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
        return this.cropping ? bf.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ff, tf) {
        var If, Lf, nf, af;
        const {
          client: df
        } = this.deps;
        if (!this.playback) {
          if (!df.setPlayback(!0)) throw new Error(bf.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const sf = this.epoch;
        let Df;
        try {
          Df = await df.open(ff, (() => (0, ef.e)(ff, tf)))
        } finally {
          this.loadingOpens--
        }
        if (sf !== this.epoch && "reloading" !== Df) throw new Error(bf.c.coreStopped.text);
        if ("opening" !== Df) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ff = function(ff) {
            switch (ff) {
              case "reloading":
                return null;
              case "stopped":
              case Ef.Yc.ModuleTrap:
                return bf.c.coreStopped;
              case Ef.Yc.ModuleLoad:
                return bf.c.viewerLoadFailed;
              case Ef.Yc.TooLarge:
                return bf.c.cantOpen
            }
          }(Df);
          if (null === ff) return;
          throw new Error(ff.text)
        }
        return this.rejectSave(new Error(bf.c.saveClosed.text)), this.fileName = null !== (If = null !== (Lf = tf.fileName) && void 0 !== Lf ? Lf : null === (nf = tf.fileHandle) || void 0 === nf ? void 0 : nf.name) && void 0 !== If ? If : null, this.fileHandle = null !== (af = tf.fileHandle) && void 0 !== af ? af : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ff, tf) => {
          this.pendingOpen = {
            resolve: ff,
            reject: tf
          }
        }))
      }
      play() {
        this.holds.has("yD") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("yD")
      }
      seek(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const If = this.lastView;
        null !== If && (tf || ff < If.tD) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ff, tf)
      }
      setSpeed(ff) {
        this.deps.client.setSpeed(ff)
      }
      setCameraMode(ff) {
        this.deps.client.setCameraMode(ff)
      }
      cycleCameraMode() {
        const ff = this.lastView;
        null !== ff && ff.state !== Ef.hd.None && this.setCameraMode(af.c[(af.c.indexOf(ff.cameraMode) + 1) % af.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ff) {
        this.edited(this.deps.client.setKeyframe(ff))
      }
      moveKeyframe(ff, tf) {
        this.edited(this.deps.client.moveKeyframe(ff, tf))
      }
      deleteKeyframes(ff, tf) {
        this.edited(this.deps.client.deleteKeyframes(ff, tf))
      }
      setMark(ff) {
        this.edited(this.deps.client.setMark(ff))
      }
      crop(ff, tf) {
        return !(tf <= ff) && (null !== this.pendingSave ? (this.deps.notify(bf.c.saveBusy), !1) : !!this.deps.client.crop(ff, tf) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(bf.c.saveBusy.text)) : new Promise(((ff, tf) => {
          const If = {
            resolve: ff,
            reject: tf
          };
          this.pendingSave = If, this.editsAtSave = this.edits, this.deps.client.save((0, af.f)()).then((ff => {
            this.pendingSave === If && this.saveStarted(ff)
          }), (ff => {
            this.pendingSave === If && this.rejectSave(ff instanceof Error ? ff : new Error(String(ff)))
          }))
        }))
      }
      saveStarted(ff) {
        switch (ff) {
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
      markSaved(ff, tf) {
        var If, bf;
        this.fileHandle = ff, this.fileName = null !== (If = null !== (bf = null === ff || void 0 === ff ? void 0 : ff.name) && void 0 !== bf ? bf : tf) && void 0 !== If ? If : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(bf.c.coreStopped.text)), this.rejectSave(new Error(bf.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ff, tf, If;
        const bf = this.deps.client.view(),
          ef = bf !== this.lastView;
        this.lastView = bf, this.opening && null !== bf && bf.state !== Ef.hd.None && bf.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, nf.f)()), this.cropAsked ? (this.cropAsked = !1, null !== bf && bf.state === Ef.hd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== bf && bf.state !== Ef.hd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Lf = 0 === this.settleFrames && 0 === (null !== (ff = null === (tf = (If = this.deps).meshPending) || void 0 === tf ? void 0 : tf.call(If)) && void 0 !== ff ? ff : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Lf && this.release("opening"), this.holds.has("seek") && Lf && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Lf && this.release("crop");
        const af = this.now();
        for (const [nf, Ef] of this.holds) !sf.has(nf) && af - Ef >= df && this.release(nf);
        this.saveRefused && !this.cropping && this.saveFailed(!1), ef && this.deps.onChange()
      }
      cropped() {
        (0, nf.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ff) {
        switch (ff.reason) {
          case Ef.Yc.TooLarge:
            break;
          case Ef.Yc.Open:
          case Ef.Yc.NothingStaged: {
            this.opening = !1, this.release("opening");
            const tf = (0, Lf.h)(ff.version) ? bf.c.replayTooOld : bf.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(tf), this.settleOpen(new Error(tf.text));
            break
          }
          case Ef.Yc.Crop:
            if (ff.code === Ef.Xc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(bf.c.cropFailed);
            break;
          case Ef.Yc.ModuleTrap:
          case Ef.Yc.ModuleLoad:
          case Ef.Yc.Port:
            this.moduleEnded(ff.reason === Ef.Yc.ModuleTrap ? bf.c.coreStopped : bf.c.cantOpen);
            break;
          case Ef.Yc.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ff.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ff) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ff), this.settleOpen(new Error(ff.text))
      }
      saveDone(ff) {
        const tf = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === tf || void 0 === tf || tf.resolve(ff)
      }
      saveFailed(ff) {
        this.rejectSave(new Error(ff ? bf.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ff) {
        ff && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(bf.c.cropBusy.text)) : this.deps.notify(bf.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ff) {
        const tf = this.pendingOpen;
        this.pendingOpen = null, null === ff ? null === tf || void 0 === tf || tf.resolve() : null === tf || void 0 === tf || tf.reject(ff)
      }
      rejectSave(ff) {
        const tf = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === tf || void 0 === tf || tf.reject(ff)
      }
      hold(ff) {
        const tf = 0 === this.holds.size;
        this.holds.set(ff, this.now()), tf && this.deps.setHoldDraws(!0)
      }
      release(ff) {
        this.holds.delete(ff) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);