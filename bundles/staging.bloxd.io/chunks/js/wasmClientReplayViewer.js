export const id = 73;
export const ids = [73];
export const modules = {
  38438: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Vt,
      e: () => pt
    });
    var dt = bt(645),
      qt = bt(27),
      Kt = bt(38408);
    const Wt = "replayFileKeptForReload",
      Dt = "replayFileKeptForReloadAt",
      Qt = "replayFileKeptForReloadTab",
      Ct = 3e5,
      Jt = 5e3;
    async function Vt(tt, jt) {
      const bt = Date.now(),
        Kt = {
          at: bt,
          bytes: tt,
          source: jt
        },
        Ct = await Promise.race([(async () => await qt.e.setItem(Dt, bt) && qt.e.setItem(Wt, Kt))(), (0, dt.K)(Jt).then((() => !1))]);
      Ct || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Vt = {
        at: bt,
        tJ: Ct
      };
      qt.j.setItem(Qt, Vt)
    }
    async function pt() {
      var tt;
      const jt = qt.j.getItem(Qt);
      null !== jt && qt.j.removeItem(Qt);
      const bt = Date.now(),
        dt = await qt.e.getItem(Dt),
        Jt = null !== jt && bt - jt.at <= Ct,
        Vt = null !== jt && dt === jt.at;
      let pt = null;
      if (null !== dt && (Vt || ("number" !== typeof dt || bt - dt > Ct)) && (pt = Jt && Vt && jt.tJ ? await qt.e.getItem(Wt) : null, await Promise.all([qt.e.removeItem(Dt), qt.e.removeItem(Wt)])), !Jt) return null;
      if ((null === (tt = pt) || void 0 === tt ? void 0 : tt.at) !== jt.at) throw new Error(Kt.e.replayNotKept.text);
      return {
        bytes: pt.bytes,
        source: pt.source
      }
    }
  },
  38435: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      h: () => Kt,
      k: () => qt
    });
    const dt = [9];

    function qt(tt) {
      return dt.includes(tt)
    }

    function Kt(tt) {
      return null !== tt && tt >= 3 && tt < dt[0]
    }
  },
  38446: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      g: () => qt
    });
    const dt = "data-replay-ui-active",
      qt = [{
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
  38449: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct,
      g: () => Vt,
      h: () => Jt
    });
    var dt = bt(16),
      qt = bt(19),
      Kt = bt(38446);

    function Wt() {
      const tt = {};
      for (const {
          group: jt
        }
        of Kt.g) tt[jt] = !0;
      return tt
    }
    let Dt = Wt();

    function Qt() {
      qt.k.kC("replayViewer|uiVisibilityChanged")
    }

    function Ct() {
      return Dt
    }

    function Jt(tt, jt) {
      Dt[tt] !== jt && (Dt = {
        ...Dt,
        [tt]: jt
      }, "nametag" === tt && dt.e.set({
        areNametagsHidden: !jt
      }), Qt())
    }

    function Vt() {
      Dt = Wt(), dt.e.set({
        areNametagsHidden: !1
      }), Qt()
    }
  },
  64635: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      HOLD_TIMEOUT_MS: () => Ct,
      ReplayViewer: () => Vt
    });
    var dt = bt(38408),
      qt = bt(38438),
      Kt = bt(38435),
      Wt = bt(38449),
      Dt = bt(5589),
      Qt = bt(54962);
    const Ct = 1e4,
      Jt = new Set(["JI"]);
    class Vt {
      constructor(tt) {
        var jt;
        this.deps = tt, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (jt = tt.now) && void 0 !== jt ? jt : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Dt.ud.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get ED() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? dt.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(tt, jt) {
        var bt, Kt, Wt, Qt;
        const {
          client: Ct
        } = this.deps;
        if (!this.playback) {
          if (!Ct.setPlayback(!0)) throw new Error(dt.e.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const Jt = this.epoch;
        let Vt;
        try {
          Vt = await Ct.open(tt, (() => (0, qt.d)(tt, jt)))
        } finally {
          this.loadingOpens--
        }
        if (Jt !== this.epoch && "reloading" !== Vt) throw new Error(dt.e.coreStopped.text);
        if ("opening" !== Vt) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const tt = function(tt) {
            switch (tt) {
              case "reloading":
                return null;
              case "stopped":
              case Dt.kd.ModuleTrap:
                return dt.e.coreStopped;
              case Dt.kd.ModuleLoad:
                return dt.e.viewerLoadFailed;
              case Dt.kd.TooLarge:
                return dt.e.cantOpen
            }
          }(Vt);
          if (null === tt) return;
          throw new Error(tt.text)
        }
        return this.rejectSave(new Error(dt.e.saveClosed.text)), this.fileName = null !== (bt = null !== (Kt = jt.fileName) && void 0 !== Kt ? Kt : null === (Wt = jt.fileHandle) || void 0 === Wt ? void 0 : Wt.name) && void 0 !== bt ? bt : null, this.fileHandle = null !== (Qt = jt.fileHandle) && void 0 !== Qt ? Qt : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((tt, jt) => {
          this.pendingOpen = {
            resolve: tt,
            reject: jt
          }
        }))
      }
      play() {
        this.holds.has("JI") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("JI")
      }
      seek(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = this.lastView;
        null !== bt && (jt || tt < bt.BJ) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(tt, jt)
      }
      setSpeed(tt) {
        this.deps.client.setSpeed(tt)
      }
      setCameraMode(tt) {
        this.deps.client.setCameraMode(tt)
      }
      cycleCameraMode() {
        const tt = this.lastView;
        null !== tt && tt.state !== Dt.ud.None && this.setCameraMode(Qt.c[(Qt.c.indexOf(tt.cameraMode) + 1) % Qt.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(tt) {
        this.edited(this.deps.client.setKeyframe(tt))
      }
      moveKeyframe(tt, jt) {
        this.edited(this.deps.client.moveKeyframe(tt, jt))
      }
      deleteKeyframes(tt, jt) {
        this.edited(this.deps.client.deleteKeyframes(tt, jt))
      }
      setMark(tt) {
        this.edited(this.deps.client.setMark(tt))
      }
      crop(tt, jt) {
        return !(jt <= tt) && (null !== this.pendingSave ? (this.deps.notify(dt.e.saveBusy), !1) : !!this.deps.client.crop(tt, jt) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(dt.e.saveBusy.text)) : new Promise(((tt, jt) => {
          const bt = {
            resolve: tt,
            reject: jt
          };
          this.pendingSave = bt, this.editsAtSave = this.edits, this.deps.client.save((0, Qt.e)()).then((tt => {
            this.pendingSave === bt && this.saveStarted(tt)
          }), (tt => {
            this.pendingSave === bt && this.rejectSave(tt instanceof Error ? tt : new Error(String(tt)))
          }))
        }))
      }
      saveStarted(tt) {
        switch (tt) {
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
      markSaved(tt, jt) {
        var bt, dt;
        this.fileHandle = tt, this.fileName = null !== (bt = null !== (dt = null === tt || void 0 === tt ? void 0 : tt.name) && void 0 !== dt ? dt : jt) && void 0 !== bt ? bt : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(dt.e.coreStopped.text)), this.rejectSave(new Error(dt.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var tt, jt, bt;
        const dt = this.deps.client.view(),
          qt = dt !== this.lastView;
        this.lastView = dt, this.opening && null !== dt && dt.state !== Dt.ud.None && dt.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Wt.g)()), this.cropAsked ? (this.cropAsked = !1, null !== dt && dt.state === Dt.ud.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== dt && dt.state !== Dt.ud.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Kt = 0 === this.settleFrames && 0 === (null !== (tt = null === (jt = (bt = this.deps).meshPending) || void 0 === jt ? void 0 : jt.call(bt)) && void 0 !== tt ? tt : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Kt && this.release("opening"), this.holds.has("seek") && Kt && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Kt && this.release("crop");
        const Qt = this.now();
        for (const [Wt, Dt] of this.holds) !Jt.has(Wt) && Qt - Dt >= Ct && this.release(Wt);
        this.saveRefused && !this.cropping && this.saveFailed(!1), qt && this.deps.onChange()
      }
      cropped() {
        (0, Wt.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(tt) {
        switch (tt.reason) {
          case Dt.kd.TooLarge:
            break;
          case Dt.kd.Open:
          case Dt.kd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const jt = (0, Kt.h)(tt.version) ? dt.e.replayTooOld : dt.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(jt), this.settleOpen(new Error(jt.text));
            break
          }
          case Dt.kd.Crop:
            if (tt.code === Dt.hd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(dt.e.cropFailed);
            break;
          case Dt.kd.ModuleTrap:
          case Dt.kd.ModuleLoad:
          case Dt.kd.Port:
            this.moduleEnded(tt.reason === Dt.kd.ModuleTrap ? dt.e.coreStopped : dt.e.cantOpen);
            break;
          case Dt.kd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${tt.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(tt) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(tt), this.settleOpen(new Error(tt.text))
      }
      saveDone(tt) {
        const jt = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === jt || void 0 === jt || jt.resolve(tt)
      }
      saveFailed(tt) {
        this.rejectSave(new Error(tt ? dt.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(tt) {
        tt && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(dt.e.cropBusy.text)) : this.deps.notify(dt.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(tt) {
        const jt = this.pendingOpen;
        this.pendingOpen = null, null === tt ? null === jt || void 0 === jt || jt.resolve() : null === jt || void 0 === jt || jt.reject(tt)
      }
      rejectSave(tt) {
        const jt = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === jt || void 0 === jt || jt.reject(tt)
      }
      hold(tt) {
        const jt = 0 === this.holds.size;
        this.holds.set(tt, this.now()), jt && this.deps.setHoldDraws(!0)
      }
      release(tt) {
        this.holds.delete(tt) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);