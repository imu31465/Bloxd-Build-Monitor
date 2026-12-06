export const id = 80;
export const ids = [80];
export const modules = {
  40064: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => xs,
      f: () => Ds
    });
    var ks = ts(707),
      os = ts(21),
      Es = ts(11169);
    const Ps = "replayFileKeptForReload",
      Os = "replayFileKeptForReloadAt",
      zs = "replayFileKeptForReloadTab",
      hs = 3e5,
      ps = 5e3;
    async function xs(ss, Cs) {
      const ts = Date.now(),
        Es = {
          at: ts,
          bytes: ss,
          source: Cs
        },
        hs = await Promise.race([(async () => await os.f.setItem(Os, ts) && os.f.setItem(Ps, Es))(), (0, ks.S)(ps).then((() => !1))]);
      hs || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const xs = {
        at: ts,
        Gx: hs
      };
      os.m.setItem(zs, xs)
    }
    async function Ds() {
      var ss;
      const Cs = os.m.getItem(zs);
      null !== Cs && os.m.removeItem(zs);
      const ts = Date.now(),
        ks = await os.f.getItem(Os),
        ps = null !== Cs && ts - Cs.at <= hs,
        xs = null !== Cs && ks === Cs.at;
      let Ds = null;
      if (null !== ks && (xs || ("number" !== typeof ks || ts - ks > hs)) && (Ds = ps && xs && Cs.Gx ? await os.f.getItem(Ps) : null, await Promise.all([os.f.removeItem(Os), os.f.removeItem(Ps)])), !ps) return null;
      if ((null === (ss = Ds) || void 0 === ss ? void 0 : ss.at) !== Cs.at) throw new Error(Es.b.replayNotKept.text);
      return {
        bytes: Ds.bytes,
        source: Ds.source
      }
    }
  },
  40049: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks,
      e: () => Es,
      g: () => os
    });
    const ks = [9];

    function os(ss) {
      return ks.includes(ss)
    }

    function Es(ss) {
      return null !== ss && ss >= 3 && ss < ks[0]
    }
  },
  40079: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      g: () => os
    });
    const ks = "data-replay-ui-active",
      os = [{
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
  40088: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs,
      f: () => xs,
      g: () => ps
    });
    var ks = ts(12),
      os = ts(14),
      Es = ts(40079);

    function Ps() {
      const ss = {};
      for (const {
          group: Cs
        }
        of Es.g) ss[Cs] = !0;
      return ss
    }
    let Os = Ps();

    function zs() {
      os.j.vx("replayViewer|uiVisibilityChanged")
    }

    function hs() {
      return Os
    }

    function ps(ss, Cs) {
      Os[ss] !== Cs && (Os = {
        ...Os,
        [ss]: Cs
      }, "nametag" === ss && ks.c.set({
        areNametagsHidden: !Cs
      }), zs())
    }

    function xs() {
      Os = Ps(), ks.c.set({
        areNametagsHidden: !1
      }), zs()
    }
  },
  67135: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      HOLD_TIMEOUT_MS: () => hs,
      ReplayViewer: () => xs
    });
    var ks = ts(11169),
      os = ts(40064),
      Es = ts(40049),
      Ps = ts(40088),
      Os = ts(6656),
      zs = ts(53939);
    const hs = 1e4,
      ps = new Set(["Wf"]);
    class xs {
      constructor(ss) {
        var Cs;
        this.deps = ss, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Cs = ss.now) && void 0 !== Cs ? Cs : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Os.zd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get hO() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? ks.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ss, Cs) {
        var ts, Es, Ps, zs;
        const {
          client: hs
        } = this.deps;
        if (!this.playback) {
          if (!hs.setPlayback(!0)) throw new Error(ks.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const ps = this.epoch;
        let xs;
        try {
          xs = await hs.open(ss, (() => (0, os.c)(ss, Cs)))
        } finally {
          this.loadingOpens--
        }
        if (ps !== this.epoch && "reloading" !== xs) throw new Error(ks.b.coreStopped.text);
        if ("opening" !== xs) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ss = function(ss) {
            switch (ss) {
              case "reloading":
                return null;
              case "stopped":
              case Os.pd.ModuleTrap:
                return ks.b.coreStopped;
              case Os.pd.ModuleLoad:
                return ks.b.viewerLoadFailed;
              case Os.pd.TooLarge:
                return ks.b.cantOpen
            }
          }(xs);
          if (null === ss) return;
          throw new Error(ss.text)
        }
        return this.rejectSave(new Error(ks.b.saveClosed.text)), this.fileName = null !== (ts = null !== (Es = Cs.fileName) && void 0 !== Es ? Es : null === (Ps = Cs.fileHandle) || void 0 === Ps ? void 0 : Ps.name) && void 0 !== ts ? ts : null, this.fileHandle = null !== (zs = Cs.fileHandle) && void 0 !== zs ? zs : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ss, Cs) => {
          this.pendingOpen = {
            resolve: ss,
            reject: Cs
          }
        }))
      }
      play() {
        this.holds.has("Wf") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Wf")
      }
      seek(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = this.lastView;
        null !== ts && (Cs || ss < ts.kD) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ss, Cs)
      }
      setSpeed(ss) {
        this.deps.client.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.client.setCameraMode(ss)
      }
      cycleCameraMode() {
        const ss = this.lastView;
        null !== ss && ss.state !== Os.zd.None && this.setCameraMode(zs.e[(zs.e.indexOf(ss.cameraMode) + 1) % zs.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ss) {
        this.edited(this.deps.client.setKeyframe(ss))
      }
      moveKeyframe(ss, Cs) {
        this.edited(this.deps.client.moveKeyframe(ss, Cs))
      }
      deleteKeyframes(ss, Cs) {
        this.edited(this.deps.client.deleteKeyframes(ss, Cs))
      }
      setMark(ss) {
        this.edited(this.deps.client.setMark(ss))
      }
      crop(ss, Cs) {
        return !(Cs <= ss) && (null !== this.pendingSave ? (this.deps.notify(ks.b.saveBusy), !1) : !!this.deps.client.crop(ss, Cs) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(ks.b.saveBusy.text)) : new Promise(((ss, Cs) => {
          const ts = {
            resolve: ss,
            reject: Cs
          };
          this.pendingSave = ts, this.editsAtSave = this.edits, this.deps.client.save((0, zs.i)()).then((ss => {
            this.pendingSave === ts && this.saveStarted(ss)
          }), (ss => {
            this.pendingSave === ts && this.rejectSave(ss instanceof Error ? ss : new Error(String(ss)))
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
      markSaved(ss, Cs) {
        var ts, ks;
        this.fileHandle = ss, this.fileName = null !== (ts = null !== (ks = null === ss || void 0 === ss ? void 0 : ss.name) && void 0 !== ks ? ks : Cs) && void 0 !== ts ? ts : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(ks.b.coreStopped.text)), this.rejectSave(new Error(ks.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ss, Cs, ts;
        const ks = this.deps.client.view(),
          os = ks !== this.lastView;
        this.lastView = ks, this.opening && null !== ks && ks.state !== Os.zd.None && ks.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Ps.f)()), this.cropAsked ? (this.cropAsked = !1, null !== ks && ks.state === Os.zd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== ks && ks.state !== Os.zd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Es = 0 === this.settleFrames && 0 === (null !== (ss = null === (Cs = (ts = this.deps).meshPending) || void 0 === Cs ? void 0 : Cs.call(ts)) && void 0 !== ss ? ss : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Es && this.release("opening"), this.holds.has("seek") && Es && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Es && this.release("crop");
        const zs = this.now();
        for (const [Ps, Os] of this.holds) !ps.has(Ps) && zs - Os >= hs && this.release(Ps);
        this.saveRefused && !this.cropping && this.saveFailed(!1), os && this.deps.onChange()
      }
      cropped() {
        (0, Ps.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ss) {
        switch (ss.reason) {
          case Os.pd.TooLarge:
            break;
          case Os.pd.Open:
          case Os.pd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Cs = (0, Es.e)(ss.version) ? ks.b.replayTooOld : ks.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(Cs), this.settleOpen(new Error(Cs.text));
            break
          }
          case Os.pd.Crop:
            if (ss.code === Os.md.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(ks.b.cropFailed);
            break;
          case Os.pd.ModuleTrap:
          case Os.pd.ModuleLoad:
          case Os.pd.Port:
            this.moduleEnded(ss.reason === Os.pd.ModuleTrap ? ks.b.coreStopped : ks.b.cantOpen);
            break;
          case Os.pd.NotLive:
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
        const Cs = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Cs || void 0 === Cs || Cs.resolve(ss)
      }
      saveFailed(ss) {
        this.rejectSave(new Error(ss ? ks.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ss) {
        ss && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(ks.b.cropBusy.text)) : this.deps.notify(ks.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ss) {
        const Cs = this.pendingOpen;
        this.pendingOpen = null, null === ss ? null === Cs || void 0 === Cs || Cs.resolve() : null === Cs || void 0 === Cs || Cs.reject(ss)
      }
      rejectSave(ss) {
        const Cs = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Cs || void 0 === Cs || Cs.reject(ss)
      }
      hold(ss) {
        const Cs = 0 === this.holds.size;
        this.holds.set(ss, this.now()), Cs && this.deps.setHoldDraws(!0)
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