export const id = 82;
export const ids = [82];
export const modules = {
  40969: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Us,
      g: () => Ps
    });
    var us = Gs(701),
      ns = Gs(41),
      cs = Gs(11531);
    const Es = "replayFileKeptForReload",
      Ks = "replayFileKeptForReloadAt",
      bs = "replayFileKeptForReloadTab",
      os = 3e5,
      Zs = 5e3;
    async function Us(ss, ws) {
      const Gs = Date.now(),
        cs = {
          at: Gs,
          bytes: ss,
          source: ws
        },
        os = await Promise.race([(async () => await ns.e.setItem(Ks, Gs) && ns.e.setItem(Es, cs))(), (0, us.R)(Zs).then((() => !1))]);
      os || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Us = {
        at: Gs,
        Uo: os
      };
      ns.h.setItem(bs, Us)
    }
    async function Ps() {
      var ss;
      const ws = ns.h.getItem(bs);
      null !== ws && ns.h.removeItem(bs);
      const Gs = Date.now(),
        us = await ns.e.getItem(Ks),
        Zs = null !== ws && Gs - ws.at <= os,
        Us = null !== ws && us === ws.at;
      let Ps = null;
      if (null !== us && (Us || ("number" !== typeof us || Gs - us > os)) && (Ps = Zs && Us && ws.Uo ? await ns.e.getItem(Es) : null, await Promise.all([ns.e.removeItem(Ks), ns.e.removeItem(Es)])), !Zs) return null;
      if ((null === (ss = Ps) || void 0 === ss ? void 0 : ss.at) !== ws.at) throw new Error(cs.e.replayNotKept.text);
      return {
        bytes: Ps.bytes,
        source: Ps.source
      }
    }
  },
  40957: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      g: () => cs,
      k: () => ns
    });
    const us = [9];

    function ns(ss) {
      return us.includes(ss)
    }

    function cs(ss) {
      return null !== ss && ss >= 3 && ss < us[0]
    }
  },
  40984: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      h: () => ns
    });
    const us = "data-replay-ui-active",
      ns = [{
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
  40988: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      h: () => Us,
      k: () => Zs
    });
    var us = Gs(22),
      ns = Gs(25),
      cs = Gs(40984);

    function Es() {
      const ss = {};
      for (const {
          group: ws
        }
        of cs.h) ss[ws] = !0;
      return ss
    }
    let Ks = Es();

    function bs() {
      ns.j.bo("replayViewer|uiVisibilityChanged")
    }

    function os() {
      return Ks
    }

    function Zs(ss, ws) {
      Ks[ss] !== ws && (Ks = {
        ...Ks,
        [ss]: ws
      }, "nametag" === ss && us.e.set({
        areNametagsHidden: !ws
      }), bs())
    }

    function Us() {
      Ks = Es(), us.e.set({
        areNametagsHidden: !1
      }), bs()
    }
  },
  68191: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      HOLD_TIMEOUT_MS: () => os,
      ReplayViewer: () => Us
    });
    var us = Gs(11531),
      ns = Gs(40969),
      cs = Gs(40957),
      Es = Gs(40988),
      Ks = Gs(7073),
      bs = Gs(54988);
    const os = 1e4,
      Zs = new Set(["zP"]);
    class Us {
      constructor(ss) {
        var ws;
        this.deps = ss, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (ws = ss.now) && void 0 !== ws ? ws : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Ks.td.None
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
        return this.cropping ? us.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ss, ws) {
        var Gs, cs, Es, bs;
        const {
          client: os
        } = this.deps;
        if (!this.playback) {
          if (!os.setPlayback(!0)) throw new Error(us.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Zs = this.epoch;
        let Us;
        try {
          Us = await os.open(ss, (() => (0, ns.d)(ss, ws)))
        } finally {
          this.loadingOpens--
        }
        if (Zs !== this.epoch && "reloading" !== Us) throw new Error(us.e.coreStopped.text);
        if ("opening" !== Us) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ss = function(ss) {
            switch (ss) {
              case "reloading":
                return null;
              case "stopped":
              case Ks.id.ModuleTrap:
                return us.e.coreStopped;
              case Ks.id.ModuleLoad:
                return us.e.viewerLoadFailed;
              case Ks.id.TooLarge:
                return us.e.cantOpen
            }
          }(Us);
          if (null === ss) return;
          throw new Error(ss.text)
        }
        return this.rejectSave(new Error(us.e.saveClosed.text)), this.fileName = null !== (Gs = null !== (cs = ws.fileName) && void 0 !== cs ? cs : null === (Es = ws.fileHandle) || void 0 === Es ? void 0 : Es.name) && void 0 !== Gs ? Gs : null, this.fileHandle = null !== (bs = ws.fileHandle) && void 0 !== bs ? bs : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ss, ws) => {
          this.pendingOpen = {
            resolve: ss,
            reject: ws
          }
        }))
      }
      play() {
        this.holds.has("zP") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("zP")
      }
      seek(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = this.lastView;
        null !== Gs && (ws || ss < Gs.vo) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ss, ws)
      }
      setSpeed(ss) {
        this.deps.client.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.client.setCameraMode(ss)
      }
      cycleCameraMode() {
        const ss = this.lastView;
        null !== ss && ss.state !== Ks.td.None && this.setCameraMode(bs.c[(bs.c.indexOf(ss.cameraMode) + 1) % bs.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ss) {
        this.edited(this.deps.client.setKeyframe(ss))
      }
      moveKeyframe(ss, ws) {
        this.edited(this.deps.client.moveKeyframe(ss, ws))
      }
      deleteKeyframes(ss, ws) {
        this.edited(this.deps.client.deleteKeyframes(ss, ws))
      }
      setMark(ss) {
        this.edited(this.deps.client.setMark(ss))
      }
      crop(ss, ws) {
        return !(ws <= ss) && (null !== this.pendingSave ? (this.deps.notify(us.e.saveBusy), !1) : !!this.deps.client.crop(ss, ws) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(us.e.saveBusy.text)) : new Promise(((ss, ws) => {
          const Gs = {
            resolve: ss,
            reject: ws
          };
          this.pendingSave = Gs, this.editsAtSave = this.edits, this.deps.client.save((0, bs.d)()).then((ss => {
            this.pendingSave === Gs && this.saveStarted(ss)
          }), (ss => {
            this.pendingSave === Gs && this.rejectSave(ss instanceof Error ? ss : new Error(String(ss)))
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
      markSaved(ss, ws) {
        var Gs, us;
        this.fileHandle = ss, this.fileName = null !== (Gs = null !== (us = null === ss || void 0 === ss ? void 0 : ss.name) && void 0 !== us ? us : ws) && void 0 !== Gs ? Gs : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(us.e.coreStopped.text)), this.rejectSave(new Error(us.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ss, ws, Gs;
        const us = this.deps.client.view(),
          ns = us !== this.lastView;
        this.lastView = us, this.opening && null !== us && us.state !== Ks.td.None && us.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Es.h)()), this.cropAsked ? (this.cropAsked = !1, null !== us && us.state === Ks.td.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== us && us.state !== Ks.td.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const cs = 0 === this.settleFrames && 0 === (null !== (ss = null === (ws = (Gs = this.deps).meshPending) || void 0 === ws ? void 0 : ws.call(Gs)) && void 0 !== ss ? ss : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && cs && this.release("opening"), this.holds.has("seek") && cs && this.release("seek"), this.holds.has("crop") && !this.cropRunning && cs && this.release("crop");
        const bs = this.now();
        for (const [Es, Ks] of this.holds) !Zs.has(Es) && bs - Ks >= os && this.release(Es);
        this.saveRefused && !this.cropping && this.saveFailed(!1), ns && this.deps.onChange()
      }
      cropped() {
        (0, Es.h)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ss) {
        switch (ss.reason) {
          case Ks.id.TooLarge:
            break;
          case Ks.id.Open:
          case Ks.id.NothingStaged: {
            this.opening = !1, this.release("opening");
            const ws = (0, cs.g)(ss.version) ? us.e.replayTooOld : us.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(ws), this.settleOpen(new Error(ws.text));
            break
          }
          case Ks.id.Crop:
            if (ss.code === Ks.gd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(us.e.cropFailed);
            break;
          case Ks.id.ModuleTrap:
          case Ks.id.ModuleLoad:
          case Ks.id.Port:
            this.moduleEnded(ss.reason === Ks.id.ModuleTrap ? us.e.coreStopped : us.e.cantOpen);
            break;
          case Ks.id.NotLive:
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
        const ws = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ws || void 0 === ws || ws.resolve(ss)
      }
      saveFailed(ss) {
        this.rejectSave(new Error(ss ? us.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ss) {
        ss && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(us.e.cropBusy.text)) : this.deps.notify(us.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ss) {
        const ws = this.pendingOpen;
        this.pendingOpen = null, null === ss ? null === ws || void 0 === ws || ws.resolve() : null === ws || void 0 === ws || ws.reject(ss)
      }
      rejectSave(ss) {
        const ws = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ws || void 0 === ws || ws.reject(ss)
      }
      hold(ss) {
        const ws = 0 === this.holds.size;
        this.holds.set(ss, this.now()), ws && this.deps.setHoldDraws(!0)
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