export const id = 83;
export const ids = [83];
export const modules = {
  40959: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => px,
      e: () => hx
    });
    var Kx = Hx(735),
      rx = Hx(42),
      vx = Hx(11706);
    const Bx = "replayFileKeptForReload",
      ox = "replayFileKeptForReloadAt",
      fx = "replayFileKeptForReloadTab",
      cx = 3e5,
      Tx = 5e3;
    async function px(xx, Ex) {
      const Hx = Date.now(),
        vx = {
          at: Hx,
          bytes: xx,
          source: Ex
        },
        cx = await Promise.race([(async () => await rx.h.setItem(ox, Hx) && rx.h.setItem(Bx, vx))(), (0, Kx.J)(Tx).then((() => !1))]);
      cx || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const px = {
        at: Hx,
        Ap: cx
      };
      rx.m.setItem(fx, px)
    }
    async function hx() {
      var xx;
      const Ex = rx.m.getItem(fx);
      null !== Ex && rx.m.removeItem(fx);
      const Hx = Date.now(),
        Kx = await rx.h.getItem(ox),
        Tx = null !== Ex && Hx - Ex.at <= cx,
        px = null !== Ex && Kx === Ex.at;
      let hx = null;
      if (null !== Kx && (px || ("number" !== typeof Kx || Hx - Kx > cx)) && (hx = Tx && px && Ex.Ap ? await rx.h.getItem(Bx) : null, await Promise.all([rx.h.removeItem(ox), rx.h.removeItem(Bx)])), !Tx) return null;
      if ((null === (xx = hx) || void 0 === xx ? void 0 : xx.at) !== Ex.at) throw new Error(vx.e.replayNotKept.text);
      return {
        bytes: hx.bytes,
        source: hx.source
      }
    }
  },
  40956: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      d: () => vx,
      h: () => rx
    });
    const Kx = [9];

    function rx(xx) {
      return Kx.includes(xx)
    }

    function vx(xx) {
      return null !== xx && xx >= 3 && xx < Kx[0]
    }
  },
  64e3: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      HOLD_TIMEOUT_MS: () => cx,
      ReplayViewer: () => px
    });
    var Kx = Hx(11706),
      rx = Hx(40959),
      vx = Hx(40956),
      Bx = Hx(6622),
      ox = Hx(7155),
      fx = Hx(53006);
    const cx = 1e4,
      Tx = new Set(["qh"]);
    class px {
      constructor(xx) {
        var Ex;
        this.deps = xx, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Ex = xx.now) && void 0 !== Ex ? Ex : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== ox.xd.None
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
        return this.cropping ? Kx.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(xx, Ex) {
        var Hx, vx, Bx, fx;
        const {
          client: cx
        } = this.deps;
        if (!this.playback) {
          if (!cx.setPlayback(!0)) throw new Error(Kx.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Tx = this.epoch;
        let px;
        try {
          px = await cx.open(xx, (() => (0, rx.c)(xx, Ex)))
        } finally {
          this.loadingOpens--
        }
        if (Tx !== this.epoch && "reloading" !== px) throw new Error(Kx.e.coreStopped.text);
        if ("opening" !== px) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const xx = function(xx) {
            switch (xx) {
              case "reloading":
                return null;
              case "stopped":
              case ox.md.ModuleTrap:
                return Kx.e.coreStopped;
              case ox.md.ModuleLoad:
                return Kx.e.viewerLoadFailed;
              case ox.md.TooLarge:
                return Kx.e.cantOpen
            }
          }(px);
          if (null === xx) return;
          throw new Error(xx.text)
        }
        return this.rejectSave(new Error(Kx.e.saveClosed.text)), this.fileName = null !== (Hx = null !== (vx = Ex.fileName) && void 0 !== vx ? vx : null === (Bx = Ex.fileHandle) || void 0 === Bx ? void 0 : Bx.name) && void 0 !== Hx ? Hx : null, this.fileHandle = null !== (fx = Ex.fileHandle) && void 0 !== fx ? fx : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((xx, Ex) => {
          this.pendingOpen = {
            resolve: xx,
            reject: Ex
          }
        }))
      }
      play() {
        this.holds.has("qh") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("qh")
      }
      seek(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Hx = this.lastView;
        null !== Hx && (Ex || xx < Hx.zp) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(xx, Ex)
      }
      setSpeed(xx) {
        this.deps.client.setSpeed(xx)
      }
      setCameraMode(xx) {
        this.deps.client.setCameraMode(xx)
      }
      cycleCameraMode() {
        const xx = this.lastView;
        null !== xx && xx.state !== ox.xd.None && this.setCameraMode(fx.d[(fx.d.indexOf(xx.cameraMode) + 1) % fx.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(xx) {
        this.edited(this.deps.client.setKeyframe(xx))
      }
      moveKeyframe(xx, Ex) {
        this.edited(this.deps.client.moveKeyframe(xx, Ex))
      }
      deleteKeyframes(xx, Ex) {
        this.edited(this.deps.client.deleteKeyframes(xx, Ex))
      }
      setMark(xx) {
        this.edited(this.deps.client.setMark(xx))
      }
      crop(xx, Ex) {
        return !(Ex <= xx) && (null !== this.pendingSave ? (this.deps.notify(Kx.e.saveBusy), !1) : !!this.deps.client.crop(xx, Ex) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Kx.e.saveBusy.text)) : new Promise(((xx, Ex) => {
          const Hx = {
            resolve: xx,
            reject: Ex
          };
          this.pendingSave = Hx, this.editsAtSave = this.edits, this.deps.client.save((0, fx.g)()).then((xx => {
            this.pendingSave === Hx && this.saveStarted(xx)
          }), (xx => {
            this.pendingSave === Hx && this.rejectSave(xx instanceof Error ? xx : new Error(String(xx)))
          }))
        }))
      }
      saveStarted(xx) {
        switch (xx) {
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
      markSaved(xx, Ex) {
        var Hx, Kx;
        this.fileHandle = xx, this.fileName = null !== (Hx = null !== (Kx = null === xx || void 0 === xx ? void 0 : xx.name) && void 0 !== Kx ? Kx : Ex) && void 0 !== Hx ? Hx : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Kx.e.coreStopped.text)), this.rejectSave(new Error(Kx.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var xx, Ex, Hx;
        const Kx = this.deps.client.view(),
          rx = Kx !== this.lastView;
        this.lastView = Kx, this.opening && null !== Kx && Kx.state !== ox.xd.None && Kx.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Bx.d)()), this.cropAsked ? (this.cropAsked = !1, null !== Kx && Kx.state === ox.xd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Kx && Kx.state !== ox.xd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const vx = 0 === this.settleFrames && 0 === (null !== (xx = null === (Ex = (Hx = this.deps).meshPending) || void 0 === Ex ? void 0 : Ex.call(Hx)) && void 0 !== xx ? xx : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && vx && this.release("opening"), this.holds.has("seek") && vx && this.release("seek"), this.holds.has("crop") && !this.cropRunning && vx && this.release("crop");
        const fx = this.now();
        for (const [Bx, ox] of this.holds) !Tx.has(Bx) && fx - ox >= cx && this.release(Bx);
        this.saveRefused && !this.cropping && this.saveFailed(!1), rx && this.deps.onChange()
      }
      cropped() {
        (0, Bx.d)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(xx) {
        switch (xx.reason) {
          case ox.md.TooLarge:
            break;
          case ox.md.Open:
          case ox.md.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Ex = (0, vx.d)(xx.version) ? Kx.e.replayTooOld : Kx.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(Ex), this.settleOpen(new Error(Ex.text));
            break
          }
          case ox.md.Crop:
            if (xx.code === ox.jd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Kx.e.cropFailed);
            break;
          case ox.md.ModuleTrap:
          case ox.md.ModuleLoad:
          case ox.md.Port:
            this.moduleEnded(xx.reason === ox.md.ModuleTrap ? Kx.e.coreStopped : Kx.e.cantOpen);
            break;
          case ox.md.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${xx.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(xx) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(xx), this.settleOpen(new Error(xx.text))
      }
      saveDone(xx) {
        const Ex = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Ex || void 0 === Ex || Ex.resolve(xx)
      }
      saveFailed(xx) {
        this.rejectSave(new Error(xx ? Kx.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(xx) {
        xx && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Kx.e.cropBusy.text)) : this.deps.notify(Kx.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(xx) {
        const Ex = this.pendingOpen;
        this.pendingOpen = null, null === xx ? null === Ex || void 0 === Ex || Ex.resolve() : null === Ex || void 0 === Ex || Ex.reject(xx)
      }
      rejectSave(xx) {
        const Ex = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Ex || void 0 === Ex || Ex.reject(xx)
      }
      hold(xx) {
        const Ex = 0 === this.holds.size;
        this.holds.set(xx, this.now()), Ex && this.deps.setHoldDraws(!0)
      }
      release(xx) {
        this.holds.delete(xx) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);