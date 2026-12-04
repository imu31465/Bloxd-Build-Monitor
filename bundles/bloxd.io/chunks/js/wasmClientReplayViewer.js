export const id = 80;
export const ids = [80];
export const modules = {
  40150: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ns,
      f: () => Ks
    });
    var fs = xs(744),
      Bs = xs(31),
      Gs = xs(10999);
    const Ys = "replayFileKeptForReload",
      Xs = "replayFileKeptForReloadAt",
      rs = "replayFileKeptForReloadTab",
      Es = 3e5,
      qs = 5e3;
    async function Ns(ss, ds) {
      const xs = Date.now(),
        Gs = {
          at: xs,
          bytes: ss,
          source: ds
        },
        Es = await Promise.race([(async () => await Bs.g.setItem(Xs, xs) && Bs.g.setItem(Ys, Gs))(), (0, fs.Z)(qs).then((() => !1))]);
      Es || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Ns = {
        at: xs,
        KE: Es
      };
      Bs.m.setItem(rs, Ns)
    }
    async function Ks() {
      var ss;
      const ds = Bs.m.getItem(rs);
      null !== ds && Bs.m.removeItem(rs);
      const xs = Date.now(),
        fs = await Bs.g.getItem(Xs),
        qs = null !== ds && xs - ds.at <= Es,
        Ns = null !== ds && fs === ds.at;
      let Ks = null;
      if (null !== fs && (Ns || ("number" !== typeof fs || xs - fs > Es)) && (Ks = qs && Ns && ds.KE ? await Bs.g.getItem(Ys) : null, await Promise.all([Bs.g.removeItem(Xs), Bs.g.removeItem(Ys)])), !qs) return null;
      if ((null === (ss = Ks) || void 0 === ss ? void 0 : ss.at) !== ds.at) throw new Error(Gs.c.replayNotKept.text);
      return {
        bytes: Ks.bytes,
        source: Ks.source
      }
    }
  },
  40131: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      f: () => Gs,
      h: () => Bs
    });
    const fs = [9];

    function Bs(ss) {
      return fs.includes(ss)
    }

    function Gs(ss) {
      return null !== ss && ss >= 3 && ss < fs[0]
    }
  },
  40163: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs,
      f: () => Bs
    });
    const fs = "data-replay-ui-active",
      Bs = [{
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
  40167: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es,
      h: () => Ns,
      i: () => qs
    });
    var fs = xs(16),
      Bs = xs(19),
      Gs = xs(40163);

    function Ys() {
      const ss = {};
      for (const {
          group: ds
        }
        of Gs.f) ss[ds] = !0;
      return ss
    }
    let Xs = Ys();

    function rs() {
      Bs.k.EE("replayViewer|uiVisibilityChanged")
    }

    function Es() {
      return Xs
    }

    function qs(ss, ds) {
      Xs[ss] !== ds && (Xs = {
        ...Xs,
        [ss]: ds
      }, "nametag" === ss && fs.c.set({
        areNametagsHidden: !ds
      }), rs())
    }

    function Ns() {
      Xs = Ys(), fs.c.set({
        areNametagsHidden: !1
      }), rs()
    }
  },
  67157: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      HOLD_TIMEOUT_MS: () => Es,
      ReplayViewer: () => Ns
    });
    var fs = xs(10999),
      Bs = xs(40150),
      Gs = xs(40131),
      Ys = xs(40167),
      Xs = xs(6603),
      rs = xs(53946);
    const Es = 1e4,
      qs = new Set(["eK"]);
    class Ns {
      constructor(ss) {
        var ds;
        this.deps = ss, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (ds = ss.now) && void 0 !== ds ? ds : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Xs.xd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get er() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? fs.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ss, ds) {
        var xs, Gs, Ys, rs;
        const {
          client: Es
        } = this.deps;
        if (!this.playback) {
          if (!Es.setPlayback(!0)) throw new Error(fs.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const qs = this.epoch;
        let Ns;
        try {
          Ns = await Es.open(ss, (() => (0, Bs.e)(ss, ds)))
        } finally {
          this.loadingOpens--
        }
        if (qs !== this.epoch && "reloading" !== Ns) throw new Error(fs.c.coreStopped.text);
        if ("opening" !== Ns) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ss = function(ss) {
            switch (ss) {
              case "reloading":
                return null;
              case "stopped":
              case Xs.md.ModuleTrap:
                return fs.c.coreStopped;
              case Xs.md.ModuleLoad:
                return fs.c.viewerLoadFailed;
              case Xs.md.TooLarge:
                return fs.c.cantOpen
            }
          }(Ns);
          if (null === ss) return;
          throw new Error(ss.text)
        }
        return this.rejectSave(new Error(fs.c.saveClosed.text)), this.fileName = null !== (xs = null !== (Gs = ds.fileName) && void 0 !== Gs ? Gs : null === (Ys = ds.fileHandle) || void 0 === Ys ? void 0 : Ys.name) && void 0 !== xs ? xs : null, this.fileHandle = null !== (rs = ds.fileHandle) && void 0 !== rs ? rs : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ss, ds) => {
          this.pendingOpen = {
            resolve: ss,
            reject: ds
          }
        }))
      }
      play() {
        this.holds.has("eK") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("eK")
      }
      seek(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = this.lastView;
        null !== xs && (ds || ss < xs.zE) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ss, ds)
      }
      setSpeed(ss) {
        this.deps.client.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.client.setCameraMode(ss)
      }
      cycleCameraMode() {
        const ss = this.lastView;
        null !== ss && ss.state !== Xs.xd.None && this.setCameraMode(rs.c[(rs.c.indexOf(ss.cameraMode) + 1) % rs.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ss) {
        this.edited(this.deps.client.setKeyframe(ss))
      }
      moveKeyframe(ss, ds) {
        this.edited(this.deps.client.moveKeyframe(ss, ds))
      }
      deleteKeyframes(ss, ds) {
        this.edited(this.deps.client.deleteKeyframes(ss, ds))
      }
      setMark(ss) {
        this.edited(this.deps.client.setMark(ss))
      }
      crop(ss, ds) {
        return !(ds <= ss) && (null !== this.pendingSave ? (this.deps.notify(fs.c.saveBusy), !1) : !!this.deps.client.crop(ss, ds) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(fs.c.saveBusy.text)) : new Promise(((ss, ds) => {
          const xs = {
            resolve: ss,
            reject: ds
          };
          this.pendingSave = xs, this.editsAtSave = this.edits, this.deps.client.save((0, rs.g)()).then((ss => {
            this.pendingSave === xs && this.saveStarted(ss)
          }), (ss => {
            this.pendingSave === xs && this.rejectSave(ss instanceof Error ? ss : new Error(String(ss)))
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
      markSaved(ss, ds) {
        var xs, fs;
        this.fileHandle = ss, this.fileName = null !== (xs = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.name) && void 0 !== fs ? fs : ds) && void 0 !== xs ? xs : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(fs.c.coreStopped.text)), this.rejectSave(new Error(fs.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ss, ds, xs;
        const fs = this.deps.client.view(),
          Bs = fs !== this.lastView;
        this.lastView = fs, this.opening && null !== fs && fs.state !== Xs.xd.None && fs.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Ys.h)()), this.cropAsked ? (this.cropAsked = !1, null !== fs && fs.state === Xs.xd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== fs && fs.state !== Xs.xd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Gs = 0 === this.settleFrames && 0 === (null !== (ss = null === (ds = (xs = this.deps).meshPending) || void 0 === ds ? void 0 : ds.call(xs)) && void 0 !== ss ? ss : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Gs && this.release("opening"), this.holds.has("seek") && Gs && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Gs && this.release("crop");
        const rs = this.now();
        for (const [Ys, Xs] of this.holds) !qs.has(Ys) && rs - Xs >= Es && this.release(Ys);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Bs && this.deps.onChange()
      }
      cropped() {
        (0, Ys.h)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ss) {
        switch (ss.reason) {
          case Xs.md.TooLarge:
            break;
          case Xs.md.Open:
          case Xs.md.NothingStaged: {
            this.opening = !1, this.release("opening");
            const ds = (0, Gs.f)(ss.version) ? fs.c.replayTooOld : fs.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(ds), this.settleOpen(new Error(ds.text));
            break
          }
          case Xs.md.Crop:
            if (ss.code === Xs.id.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(fs.c.cropFailed);
            break;
          case Xs.md.ModuleTrap:
          case Xs.md.ModuleLoad:
          case Xs.md.Port:
            this.moduleEnded(ss.reason === Xs.md.ModuleTrap ? fs.c.coreStopped : fs.c.cantOpen);
            break;
          case Xs.md.NotLive:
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
        const ds = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ds || void 0 === ds || ds.resolve(ss)
      }
      saveFailed(ss) {
        this.rejectSave(new Error(ss ? fs.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ss) {
        ss && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(fs.c.cropBusy.text)) : this.deps.notify(fs.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ss) {
        const ds = this.pendingOpen;
        this.pendingOpen = null, null === ss ? null === ds || void 0 === ds || ds.resolve() : null === ds || void 0 === ds || ds.reject(ss)
      }
      rejectSave(ss) {
        const ds = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ds || void 0 === ds || ds.reject(ss)
      }
      hold(ss) {
        const ds = 0 === this.holds.size;
        this.holds.set(ss, this.now()), ds && this.deps.setHoldDraws(!0)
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