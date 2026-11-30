export const id = 74;
export const ids = [74];
export const modules = {
  38951: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Hs,
      i: () => as
    });
    var Ts = fs(641),
      ws = fs(34),
      Ds = fs(10361);
    const Ks = "replayFileKeptForReload",
      ls = "replayFileKeptForReloadAt",
      Fs = "replayFileKeptForReloadTab",
      vs = 3e5,
      Us = 5e3;
    async function Hs(ss, Qs) {
      const fs = Date.now(),
        Ds = {
          at: fs,
          bytes: ss,
          source: Qs
        },
        vs = await Promise.race([(async () => await ws.g.setItem(ls, fs) && ws.g.setItem(Ks, Ds))(), (0, Ts.U)(Us).then((() => !1))]);
      vs || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Hs = {
        at: fs,
        QH: vs
      };
      ws.o.setItem(Fs, Hs)
    }
    async function as() {
      var ss;
      const Qs = ws.o.getItem(Fs);
      null !== Qs && ws.o.removeItem(Fs);
      const fs = Date.now(),
        Ts = await ws.g.getItem(ls),
        Us = null !== Qs && fs - Qs.at <= vs,
        Hs = null !== Qs && Ts === Qs.at;
      let as = null;
      if (null !== Ts && (Hs || ("number" !== typeof Ts || fs - Ts > vs)) && (as = Us && Hs && Qs.QH ? await ws.g.getItem(Ks) : null, await Promise.all([ws.g.removeItem(ls), ws.g.removeItem(Ks)])), !Us) return null;
      if ((null === (ss = as) || void 0 === ss ? void 0 : ss.at) !== Qs.at) throw new Error(Ds.b.replayNotKept.text);
      return {
        bytes: as.bytes,
        source: as.source
      }
    }
  },
  38940: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      f: () => Ds,
      j: () => ws
    });
    const Ts = [9];

    function ws(ss) {
      return Ts.includes(ss)
    }

    function Ds(ss) {
      return null !== ss && ss >= 3 && ss < Ts[0]
    }
  },
  38960: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      h: () => ws
    });
    const Ts = "data-replay-ui-active",
      ws = [{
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
  38966: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs,
      c: () => Hs,
      g: () => Us
    });
    var Ts = fs(20),
      ws = fs(28),
      Ds = fs(38960);

    function Ks() {
      const ss = {};
      for (const {
          group: Qs
        }
        of Ds.h) ss[Qs] = !0;
      return ss
    }
    let ls = Ks();

    function Fs() {
      ws.k.oU("replayViewer|uiVisibilityChanged")
    }

    function vs() {
      return ls
    }

    function Us(ss, Qs) {
      ls[ss] !== Qs && (ls = {
        ...ls,
        [ss]: Qs
      }, "nametag" === ss && Ts.d.set({
        areNametagsHidden: !Qs
      }), Fs())
    }

    function Hs() {
      ls = Ks(), Ts.d.set({
        areNametagsHidden: !1
      }), Fs()
    }
  },
  65112: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      HOLD_TIMEOUT_MS: () => vs,
      ReplayViewer: () => Hs
    });
    var Ts = fs(10361),
      ws = fs(38951),
      Ds = fs(38940),
      Ks = fs(38966),
      ls = fs(5926),
      Fs = fs(52438);
    const vs = 1e4,
      Us = new Set(["UO"]);
    class Hs {
      constructor(ss) {
        var Qs;
        this.deps = ss, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Qs = ss.now) && void 0 !== Qs ? Qs : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== ls.ud.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get Vl() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Ts.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ss, Qs) {
        var fs, Ds, Ks, Fs;
        const {
          client: vs
        } = this.deps;
        if (!this.playback) {
          if (!vs.setPlayback(!0)) throw new Error(Ts.b.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const Us = this.epoch;
        let Hs;
        try {
          Hs = await vs.open(ss, (() => (0, ws.e)(ss, Qs)))
        } finally {
          this.loadingOpens--
        }
        if (Us !== this.epoch && "reloading" !== Hs) throw new Error(Ts.b.coreStopped.text);
        if ("opening" !== Hs) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ss = function(ss) {
            switch (ss) {
              case "reloading":
                return null;
              case "stopped":
              case ls.kd.ModuleTrap:
                return Ts.b.coreStopped;
              case ls.kd.ModuleLoad:
                return Ts.b.viewerLoadFailed;
              case ls.kd.TooLarge:
                return Ts.b.cantOpen
            }
          }(Hs);
          if (null === ss) return;
          throw new Error(ss.text)
        }
        return this.rejectSave(new Error(Ts.b.saveClosed.text)), this.fileName = null !== (fs = null !== (Ds = Qs.fileName) && void 0 !== Ds ? Ds : null === (Ks = Qs.fileHandle) || void 0 === Ks ? void 0 : Ks.name) && void 0 !== fs ? fs : null, this.fileHandle = null !== (Fs = Qs.fileHandle) && void 0 !== Fs ? Fs : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ss, Qs) => {
          this.pendingOpen = {
            resolve: ss,
            reject: Qs
          }
        }))
      }
      play() {
        this.holds.has("UO") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("UO")
      }
      seek(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = this.lastView;
        null !== fs && (Qs || ss < fs.kH) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ss, Qs)
      }
      setSpeed(ss) {
        this.deps.client.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.client.setCameraMode(ss)
      }
      cycleCameraMode() {
        const ss = this.lastView;
        null !== ss && ss.state !== ls.ud.None && this.setCameraMode(Fs.e[(Fs.e.indexOf(ss.cameraMode) + 1) % Fs.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ss) {
        this.edited(this.deps.client.setKeyframe(ss))
      }
      moveKeyframe(ss, Qs) {
        this.edited(this.deps.client.moveKeyframe(ss, Qs))
      }
      deleteKeyframes(ss, Qs) {
        this.edited(this.deps.client.deleteKeyframes(ss, Qs))
      }
      setMark(ss) {
        this.edited(this.deps.client.setMark(ss))
      }
      crop(ss, Qs) {
        return !(Qs <= ss) && (null !== this.pendingSave ? (this.deps.notify(Ts.b.saveBusy), !1) : !!this.deps.client.crop(ss, Qs) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Ts.b.saveBusy.text)) : new Promise(((ss, Qs) => {
          const fs = {
            resolve: ss,
            reject: Qs
          };
          this.pendingSave = fs, this.editsAtSave = this.edits, this.deps.client.save((0, Fs.g)()).then((ss => {
            this.pendingSave === fs && this.saveStarted(ss)
          }), (ss => {
            this.pendingSave === fs && this.rejectSave(ss instanceof Error ? ss : new Error(String(ss)))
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
      markSaved(ss, Qs) {
        var fs, Ts;
        this.fileHandle = ss, this.fileName = null !== (fs = null !== (Ts = null === ss || void 0 === ss ? void 0 : ss.name) && void 0 !== Ts ? Ts : Qs) && void 0 !== fs ? fs : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Ts.b.coreStopped.text)), this.rejectSave(new Error(Ts.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ss, Qs, fs;
        const Ts = this.deps.client.view(),
          ws = Ts !== this.lastView;
        this.lastView = Ts, this.opening && null !== Ts && Ts.state !== ls.ud.None && Ts.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Ks.c)()), this.cropAsked ? (this.cropAsked = !1, null !== Ts && Ts.state === ls.ud.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Ts && Ts.state !== ls.ud.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Ds = 0 === this.settleFrames && 0 === (null !== (ss = null === (Qs = (fs = this.deps).meshPending) || void 0 === Qs ? void 0 : Qs.call(fs)) && void 0 !== ss ? ss : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Ds && this.release("opening"), this.holds.has("seek") && Ds && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Ds && this.release("crop");
        const Fs = this.now();
        for (const [Ks, ls] of this.holds) !Us.has(Ks) && Fs - ls >= vs && this.release(Ks);
        this.saveRefused && !this.cropping && this.saveFailed(!1), ws && this.deps.onChange()
      }
      cropped() {
        (0, Ks.c)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ss) {
        switch (ss.reason) {
          case ls.kd.TooLarge:
            break;
          case ls.kd.Open:
          case ls.kd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Qs = (0, Ds.f)(ss.version) ? Ts.b.replayTooOld : Ts.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(Qs), this.settleOpen(new Error(Qs.text));
            break
          }
          case ls.kd.Crop:
            if (ss.code === ls.id.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Ts.b.cropFailed);
            break;
          case ls.kd.ModuleTrap:
          case ls.kd.ModuleLoad:
          case ls.kd.Port:
            this.moduleEnded(ss.reason === ls.kd.ModuleTrap ? Ts.b.coreStopped : Ts.b.cantOpen);
            break;
          case ls.kd.NotLive:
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
        const Qs = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Qs || void 0 === Qs || Qs.resolve(ss)
      }
      saveFailed(ss) {
        this.rejectSave(new Error(ss ? Ts.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ss) {
        ss && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Ts.b.cropBusy.text)) : this.deps.notify(Ts.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ss) {
        const Qs = this.pendingOpen;
        this.pendingOpen = null, null === ss ? null === Qs || void 0 === Qs || Qs.resolve() : null === Qs || void 0 === Qs || Qs.reject(ss)
      }
      rejectSave(ss) {
        const Qs = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Qs || void 0 === Qs || Qs.reject(ss)
      }
      hold(ss) {
        const Qs = 0 === this.holds.size;
        this.holds.set(ss, this.now()), Qs && this.deps.setHoldDraws(!0)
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