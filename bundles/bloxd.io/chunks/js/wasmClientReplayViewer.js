export const id = 80;
export const ids = [80];
export const modules = {
  39958: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Xs,
      f: () => ds
    });
    var Ps = qs(766),
      as = qs(36),
      Ys = qs(10933);
    const bs = "replayFileKeptForReload",
      gs = "replayFileKeptForReloadAt",
      vs = "replayFileKeptForReloadTab",
      Fs = 3e5,
      zs = 5e3;
    async function Xs(ss, Ms) {
      const qs = Date.now(),
        Ys = {
          at: qs,
          bytes: ss,
          source: Ms
        },
        Fs = await Promise.race([(async () => await as.f.setItem(gs, qs) && as.f.setItem(bs, Ys))(), (0, Ps.O)(zs).then((() => !1))]);
      Fs || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Xs = {
        at: qs,
        uz: Fs
      };
      as.l.setItem(vs, Xs)
    }
    async function ds() {
      var ss;
      const Ms = as.l.getItem(vs);
      null !== Ms && as.l.removeItem(vs);
      const qs = Date.now(),
        Ps = await as.f.getItem(gs),
        zs = null !== Ms && qs - Ms.at <= Fs,
        Xs = null !== Ms && Ps === Ms.at;
      let ds = null;
      if (null !== Ps && (Xs || ("number" !== typeof Ps || qs - Ps > Fs)) && (ds = zs && Xs && Ms.uz ? await as.f.getItem(bs) : null, await Promise.all([as.f.removeItem(gs), as.f.removeItem(bs)])), !zs) return null;
      if ((null === (ss = ds) || void 0 === ss ? void 0 : ss.at) !== Ms.at) throw new Error(Ys.b.replayNotKept.text);
      return {
        bytes: ds.bytes,
        source: ds.source
      }
    }
  },
  39945: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      f: () => Ys,
      j: () => as
    });
    const Ps = [9];

    function as(ss) {
      return Ps.includes(ss)
    }

    function Ys(ss) {
      return null !== ss && ss >= 3 && ss < Ps[0]
    }
  },
  39965: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      e: () => as
    });
    const Ps = "data-replay-ui-active",
      as = [{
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
  39967: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs,
      i: () => Xs,
      j: () => zs
    });
    var Ps = qs(25),
      as = qs(28),
      Ys = qs(39965);

    function bs() {
      const ss = {};
      for (const {
          group: Ms
        }
        of Ys.e) ss[Ms] = !0;
      return ss
    }
    let gs = bs();

    function vs() {
      as.l.ez("replayViewer|uiVisibilityChanged")
    }

    function Fs() {
      return gs
    }

    function zs(ss, Ms) {
      gs[ss] !== Ms && (gs = {
        ...gs,
        [ss]: Ms
      }, "nametag" === ss && Ps.d.set({
        areNametagsHidden: !Ms
      }), vs())
    }

    function Xs() {
      gs = bs(), Ps.d.set({
        areNametagsHidden: !1
      }), vs()
    }
  },
  67250: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      HOLD_TIMEOUT_MS: () => Fs,
      ReplayViewer: () => Xs
    });
    var Ps = qs(10933),
      as = qs(39958),
      Ys = qs(39945),
      bs = qs(39967),
      gs = qs(6510),
      vs = qs(53980);
    const Fs = 1e4,
      zs = new Set(["WB"]);
    class Xs {
      constructor(ss) {
        var Ms;
        this.deps = ss, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Ms = ss.now) && void 0 !== Ms ? Ms : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== gs.Ed.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get fb() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Ps.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ss, Ms) {
        var qs, Ys, bs, vs;
        const {
          client: Fs
        } = this.deps;
        if (!this.playback) {
          if (!Fs.setPlayback(!0)) throw new Error(Ps.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const zs = this.epoch;
        let Xs;
        try {
          Xs = await Fs.open(ss, (() => (0, as.e)(ss, Ms)))
        } finally {
          this.loadingOpens--
        }
        if (zs !== this.epoch && "reloading" !== Xs) throw new Error(Ps.b.coreStopped.text);
        if ("opening" !== Xs) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ss = function(ss) {
            switch (ss) {
              case "reloading":
                return null;
              case "stopped":
              case gs.vd.ModuleTrap:
                return Ps.b.coreStopped;
              case gs.vd.ModuleLoad:
                return Ps.b.viewerLoadFailed;
              case gs.vd.TooLarge:
                return Ps.b.cantOpen
            }
          }(Xs);
          if (null === ss) return;
          throw new Error(ss.text)
        }
        return this.rejectSave(new Error(Ps.b.saveClosed.text)), this.fileName = null !== (qs = null !== (Ys = Ms.fileName) && void 0 !== Ys ? Ys : null === (bs = Ms.fileHandle) || void 0 === bs ? void 0 : bs.name) && void 0 !== qs ? qs : null, this.fileHandle = null !== (vs = Ms.fileHandle) && void 0 !== vs ? vs : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ss, Ms) => {
          this.pendingOpen = {
            resolve: ss,
            reject: Ms
          }
        }))
      }
      play() {
        this.holds.has("WB") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("WB")
      }
      seek(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = this.lastView;
        null !== qs && (Ms || ss < qs.iX) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ss, Ms)
      }
      setSpeed(ss) {
        this.deps.client.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.client.setCameraMode(ss)
      }
      cycleCameraMode() {
        const ss = this.lastView;
        null !== ss && ss.state !== gs.Ed.None && this.setCameraMode(vs.e[(vs.e.indexOf(ss.cameraMode) + 1) % vs.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ss) {
        this.edited(this.deps.client.setKeyframe(ss))
      }
      moveKeyframe(ss, Ms) {
        this.edited(this.deps.client.moveKeyframe(ss, Ms))
      }
      deleteKeyframes(ss, Ms) {
        this.edited(this.deps.client.deleteKeyframes(ss, Ms))
      }
      setMark(ss) {
        this.edited(this.deps.client.setMark(ss))
      }
      crop(ss, Ms) {
        return !(Ms <= ss) && (null !== this.pendingSave ? (this.deps.notify(Ps.b.saveBusy), !1) : !!this.deps.client.crop(ss, Ms) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Ps.b.saveBusy.text)) : new Promise(((ss, Ms) => {
          const qs = {
            resolve: ss,
            reject: Ms
          };
          this.pendingSave = qs, this.editsAtSave = this.edits, this.deps.client.save((0, vs.f)()).then((ss => {
            this.pendingSave === qs && this.saveStarted(ss)
          }), (ss => {
            this.pendingSave === qs && this.rejectSave(ss instanceof Error ? ss : new Error(String(ss)))
          }))
        }))
      }
      saveStarted(ss) {
        switch (ss) {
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
      markSaved(ss, Ms) {
        var qs, Ps;
        this.fileHandle = ss, this.fileName = null !== (qs = null !== (Ps = null === ss || void 0 === ss ? void 0 : ss.name) && void 0 !== Ps ? Ps : Ms) && void 0 !== qs ? qs : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Ps.b.coreStopped.text)), this.rejectSave(new Error(Ps.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ss, Ms, qs;
        const Ps = this.deps.client.view(),
          as = Ps !== this.lastView;
        this.lastView = Ps, this.opening && null !== Ps && Ps.state !== gs.Ed.None && Ps.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, bs.i)()), this.cropAsked ? (this.cropAsked = !1, null !== Ps && Ps.state === gs.Ed.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Ps && Ps.state !== gs.Ed.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Ys = 0 === this.settleFrames && 0 === (null !== (ss = null === (Ms = (qs = this.deps).meshPending) || void 0 === Ms ? void 0 : Ms.call(qs)) && void 0 !== ss ? ss : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Ys && this.release("opening"), this.holds.has("seek") && Ys && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Ys && this.release("crop");
        const vs = this.now();
        for (const [bs, gs] of this.holds) !zs.has(bs) && vs - gs >= Fs && this.release(bs);
        this.saveRefused && !this.cropping && this.saveFailed(!1), as && this.deps.onChange()
      }
      cropped() {
        (0, bs.i)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ss) {
        switch (ss.reason) {
          case gs.vd.TooLarge:
            break;
          case gs.vd.Open:
          case gs.vd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Ms = (0, Ys.f)(ss.version) ? Ps.b.replayTooOld : Ps.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(Ms), this.settleOpen(new Error(Ms.text));
            break
          }
          case gs.vd.Crop:
            if (ss.code === gs.sd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Ps.b.cropFailed);
            break;
          case gs.vd.ModuleTrap:
          case gs.vd.ModuleLoad:
          case gs.vd.Port:
            this.moduleEnded(ss.reason === gs.vd.ModuleTrap ? Ps.b.coreStopped : Ps.b.cantOpen);
            break;
          case gs.vd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ss.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ss) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ss), this.settleOpen(new Error(ss.text))
      }
      saveDone(ss) {
        const Ms = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Ms || void 0 === Ms || Ms.resolve(ss)
      }
      saveFailed(ss) {
        this.rejectSave(new Error(ss ? Ps.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ss) {
        ss && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Ps.b.cropBusy.text)) : this.deps.notify(Ps.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ss) {
        const Ms = this.pendingOpen;
        this.pendingOpen = null, null === ss ? null === Ms || void 0 === Ms || Ms.resolve() : null === Ms || void 0 === Ms || Ms.reject(ss)
      }
      rejectSave(ss) {
        const Ms = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Ms || void 0 === Ms || Ms.reject(ss)
      }
      hold(ss) {
        const Ms = 0 === this.holds.size;
        this.holds.set(ss, this.now()), Ms && this.deps.setHoldDraws(!0)
      }
      release(ss) {
        this.holds.delete(ss) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);