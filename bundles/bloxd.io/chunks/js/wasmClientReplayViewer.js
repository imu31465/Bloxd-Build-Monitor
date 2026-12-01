export const id = 74;
export const ids = [74];
export const modules = {
  39331: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ox,
      e: () => ix
    });
    var rx = Ox(730),
      Kx = Ox(29),
      hx = Ox(10452);
    const cx = "replayFileKeptForReload",
      Jx = "replayFileKeptForReloadAt",
      tx = "replayFileKeptForReloadTab",
      Sx = 3e5,
      Dx = 5e3;
    async function ox(xx, Hx) {
      const Ox = Date.now(),
        hx = {
          at: Ox,
          bytes: xx,
          source: Hx
        },
        Sx = await Promise.race([(async () => await Kx.e.setItem(Jx, Ox) && Kx.e.setItem(cx, hx))(), (0, rx.X)(Dx).then((() => !1))]);
      Sx || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const ox = {
        at: Ox,
        Wo: Sx
      };
      Kx.j.setItem(tx, ox)
    }
    async function ix() {
      var xx;
      const Hx = Kx.j.getItem(tx);
      null !== Hx && Kx.j.removeItem(tx);
      const Ox = Date.now(),
        rx = await Kx.e.getItem(Jx),
        Dx = null !== Hx && Ox - Hx.at <= Sx,
        ox = null !== Hx && rx === Hx.at;
      let ix = null;
      if (null !== rx && (ox || ("number" !== typeof rx || Ox - rx > Sx)) && (ix = Dx && ox && Hx.Wo ? await Kx.e.getItem(cx) : null, await Promise.all([Kx.e.removeItem(Jx), Kx.e.removeItem(cx)])), !Dx) return null;
      if ((null === (xx = ix) || void 0 === xx ? void 0 : xx.at) !== Hx.at) throw new Error(hx.d.replayNotKept.text);
      return {
        bytes: ix.bytes,
        source: ix.source
      }
    }
  },
  39312: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx,
      i: () => hx,
      m: () => Kx
    });
    const rx = [9];

    function Kx(xx) {
      return rx.includes(xx)
    }

    function hx(xx) {
      return null !== xx && xx >= 3 && xx < rx[0]
    }
  },
  39347: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx,
      e: () => Kx
    });
    const rx = "data-replay-ui-active",
      Kx = [{
        group: "middleTextTop",
        dataAttr: "data-replay-hide-middle-text-top",
        label: "Middle text top"
      }, {
        group: "middleTextUpper",
        dataAttr: "data-replay-hide-middle-text-upper",
        label: "Middle text upper"
      }, {
        group: "middleTextLower",
        dataAttr: "data-replay-hide-middle-text-lower",
        label: "Middle text lower"
      }, {
        group: "rightInfoText",
        dataAttr: "data-replay-hide-right-info-text",
        label: "Right info text"
      }, {
        group: "crosshair",
        dataAttr: "data-replay-hide-crosshair",
        label: "Crosshair"
      }, {
        group: "flyingMiddleText",
        dataAttr: "data-replay-hide-flying-middle-text",
        label: "Flying middle text"
      }, {
        group: "hotbar",
        dataAttr: "data-replay-hide-hotbar",
        label: "Hotbar (shop, inventory, item name)"
      }, {
        group: "auraBar",
        dataAttr: "data-replay-hide-aura-bar",
        label: "Aura XP bar"
      }, {
        group: "healthAndShield",
        dataAttr: "data-replay-hide-health-and-shield",
        label: "Health bar and shield bar"
      }, {
        group: "effectInfo",
        dataAttr: "data-replay-hide-effect-info",
        label: "Effect info"
      }, {
        group: "nametag",
        dataAttr: null,
        label: "Nametags"
      }, {
        group: "everythingElse",
        dataAttr: "data-replay-hide-everything-else",
        label: "Everything else"
      }]
  },
  39349: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Sx,
      d: () => ox,
      h: () => Dx
    });
    var rx = Ox(17),
      Kx = Ox(21),
      hx = Ox(39347);

    function cx() {
      const xx = {};
      for (const {
          group: Hx
        }
        of hx.e) xx[Hx] = !0;
      return xx
    }
    let Jx = cx();

    function tx() {
      Kx.j.ao("replayViewer|uiVisibilityChanged")
    }

    function Sx() {
      return Jx
    }

    function Dx(xx, Hx) {
      Jx[xx] !== Hx && (Jx = {
        ...Jx,
        [xx]: Hx
      }, "nametag" === xx && rx.b.set({
        areNametagsHidden: !Hx
      }), tx())
    }

    function ox() {
      Jx = cx(), rx.b.set({
        areNametagsHidden: !1
      }), tx()
    }
  },
  65455: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      HOLD_TIMEOUT_MS: () => Sx,
      ReplayViewer: () => ox
    });
    var rx = Ox(10452),
      Kx = Ox(39331),
      hx = Ox(39312),
      cx = Ox(39349),
      Jx = Ox(5956),
      tx = Ox(52966);
    const Sx = 1e4,
      Dx = new Set(["eI"]);
    class ox {
      constructor(xx) {
        var Hx;
        this.deps = xx, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Hx = xx.now) && void 0 !== Hx ? Hx : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Jx.Tc.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get UJ() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? rx.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(xx, Hx) {
        var Ox, hx, cx, tx;
        const {
          client: Sx
        } = this.deps;
        if (!this.playback) {
          if (!Sx.setPlayback(!0)) throw new Error(rx.d.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const Dx = this.epoch;
        let ox;
        try {
          ox = await Sx.open(xx, (() => (0, Kx.c)(xx, Hx)))
        } finally {
          this.loadingOpens--
        }
        if (Dx !== this.epoch && "reloading" !== ox) throw new Error(rx.d.coreStopped.text);
        if ("opening" !== ox) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const xx = function(xx) {
            switch (xx) {
              case "reloading":
                return null;
              case "stopped":
              case Jx.Lc.ModuleTrap:
                return rx.d.coreStopped;
              case Jx.Lc.ModuleLoad:
                return rx.d.viewerLoadFailed;
              case Jx.Lc.TooLarge:
                return rx.d.cantOpen
            }
          }(ox);
          if (null === xx) return;
          throw new Error(xx.text)
        }
        return this.rejectSave(new Error(rx.d.saveClosed.text)), this.fileName = null !== (Ox = null !== (hx = Hx.fileName) && void 0 !== hx ? hx : null === (cx = Hx.fileHandle) || void 0 === cx ? void 0 : cx.name) && void 0 !== Ox ? Ox : null, this.fileHandle = null !== (tx = Hx.fileHandle) && void 0 !== tx ? tx : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((xx, Hx) => {
          this.pendingOpen = {
            resolve: xx,
            reject: Hx
          }
        }))
      }
      play() {
        this.holds.has("eI") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("eI")
      }
      seek(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = this.lastView;
        null !== Ox && (Hx || xx < Ox.xi) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(xx, Hx)
      }
      setSpeed(xx) {
        this.deps.client.setSpeed(xx)
      }
      setCameraMode(xx) {
        this.deps.client.setCameraMode(xx)
      }
      cycleCameraMode() {
        const xx = this.lastView;
        null !== xx && xx.state !== Jx.Tc.None && this.setCameraMode(tx.c[(tx.c.indexOf(xx.cameraMode) + 1) % tx.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(xx) {
        this.edited(this.deps.client.setKeyframe(xx))
      }
      moveKeyframe(xx, Hx) {
        this.edited(this.deps.client.moveKeyframe(xx, Hx))
      }
      deleteKeyframes(xx, Hx) {
        this.edited(this.deps.client.deleteKeyframes(xx, Hx))
      }
      setMark(xx) {
        this.edited(this.deps.client.setMark(xx))
      }
      crop(xx, Hx) {
        return !(Hx <= xx) && (null !== this.pendingSave ? (this.deps.notify(rx.d.saveBusy), !1) : !!this.deps.client.crop(xx, Hx) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(rx.d.saveBusy.text)) : new Promise(((xx, Hx) => {
          const Ox = {
            resolve: xx,
            reject: Hx
          };
          this.pendingSave = Ox, this.editsAtSave = this.edits, this.deps.client.save((0, tx.d)()).then((xx => {
            this.pendingSave === Ox && this.saveStarted(xx)
          }), (xx => {
            this.pendingSave === Ox && this.rejectSave(xx instanceof Error ? xx : new Error(String(xx)))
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
      markSaved(xx, Hx) {
        var Ox, rx;
        this.fileHandle = xx, this.fileName = null !== (Ox = null !== (rx = null === xx || void 0 === xx ? void 0 : xx.name) && void 0 !== rx ? rx : Hx) && void 0 !== Ox ? Ox : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(rx.d.coreStopped.text)), this.rejectSave(new Error(rx.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var xx, Hx, Ox;
        const rx = this.deps.client.view(),
          Kx = rx !== this.lastView;
        this.lastView = rx, this.opening && null !== rx && rx.state !== Jx.Tc.None && rx.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, cx.d)()), this.cropAsked ? (this.cropAsked = !1, null !== rx && rx.state === Jx.Tc.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== rx && rx.state !== Jx.Tc.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const hx = 0 === this.settleFrames && 0 === (null !== (xx = null === (Hx = (Ox = this.deps).meshPending) || void 0 === Hx ? void 0 : Hx.call(Ox)) && void 0 !== xx ? xx : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && hx && this.release("opening"), this.holds.has("seek") && hx && this.release("seek"), this.holds.has("crop") && !this.cropRunning && hx && this.release("crop");
        const tx = this.now();
        for (const [cx, Jx] of this.holds) !Dx.has(cx) && tx - Jx >= Sx && this.release(cx);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Kx && this.deps.onChange()
      }
      cropped() {
        (0, cx.d)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(xx) {
        switch (xx.reason) {
          case Jx.Lc.TooLarge:
            break;
          case Jx.Lc.Open:
          case Jx.Lc.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Hx = (0, hx.i)(xx.version) ? rx.d.replayTooOld : rx.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(Hx), this.settleOpen(new Error(Hx.text));
            break
          }
          case Jx.Lc.Crop:
            if (xx.code === Jx.Kc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(rx.d.cropFailed);
            break;
          case Jx.Lc.ModuleTrap:
          case Jx.Lc.ModuleLoad:
          case Jx.Lc.Port:
            this.moduleEnded(xx.reason === Jx.Lc.ModuleTrap ? rx.d.coreStopped : rx.d.cantOpen);
            break;
          case Jx.Lc.NotLive:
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
        const Hx = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Hx || void 0 === Hx || Hx.resolve(xx)
      }
      saveFailed(xx) {
        this.rejectSave(new Error(xx ? rx.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(xx) {
        xx && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(rx.d.cropBusy.text)) : this.deps.notify(rx.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(xx) {
        const Hx = this.pendingOpen;
        this.pendingOpen = null, null === xx ? null === Hx || void 0 === Hx || Hx.resolve() : null === Hx || void 0 === Hx || Hx.reject(xx)
      }
      rejectSave(xx) {
        const Hx = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Hx || void 0 === Hx || Hx.reject(xx)
      }
      hold(xx) {
        const Hx = 0 === this.holds.size;
        this.holds.set(xx, this.now()), Hx && this.deps.setHoldDraws(!0)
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