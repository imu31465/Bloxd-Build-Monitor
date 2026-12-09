export const id = 82;
export const ids = [82];
export const modules = {
  41108: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => mt,
      f: () => Tt
    });
    var Lt = ht(723),
      Rt = ht(39),
      At = ht(11620);
    const bt = "replayFileKeptForReload",
      Ut = "replayFileKeptForReloadAt",
      Gt = "replayFileKeptForReloadTab",
      et = 3e5,
      kt = 5e3;
    async function mt(tt, pt) {
      const ht = Date.now(),
        At = {
          at: ht,
          bytes: tt,
          source: pt
        },
        et = await Promise.race([(async () => await Rt.f.setItem(Ut, ht) && Rt.f.setItem(bt, At))(), (0, Lt.R)(kt).then((() => !1))]);
      et || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const mt = {
        at: ht,
        km: et
      };
      Rt.h.setItem(Gt, mt)
    }
    async function Tt() {
      var tt;
      const pt = Rt.h.getItem(Gt);
      null !== pt && Rt.h.removeItem(Gt);
      const ht = Date.now(),
        Lt = await Rt.f.getItem(Ut),
        kt = null !== pt && ht - pt.at <= et,
        mt = null !== pt && Lt === pt.at;
      let Tt = null;
      if (null !== Lt && (mt || ("number" !== typeof Lt || ht - Lt > et)) && (Tt = kt && mt && pt.km ? await Rt.f.getItem(bt) : null, await Promise.all([Rt.f.removeItem(Ut), Rt.f.removeItem(bt)])), !kt) return null;
      if ((null === (tt = Tt) || void 0 === tt ? void 0 : tt.at) !== pt.at) throw new Error(At.b.replayNotKept.text);
      return {
        bytes: Tt.bytes,
        source: Tt.source
      }
    }
  },
  41096: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      h: () => At,
      i: () => Rt
    });
    const Lt = [9];

    function Rt(tt) {
      return Lt.includes(tt)
    }

    function At(tt) {
      return null !== tt && tt >= 3 && tt < Lt[0]
    }
  },
  41116: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt,
      d: () => Rt
    });
    const Lt = "data-replay-ui-active",
      Rt = [{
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
  41123: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => et,
      e: () => mt,
      i: () => kt
    });
    var Lt = ht(22),
      Rt = ht(26),
      At = ht(41116);

    function bt() {
      const tt = {};
      for (const {
          group: pt
        }
        of At.d) tt[pt] = !0;
      return tt
    }
    let Ut = bt();

    function Gt() {
      Rt.m.bm("replayViewer|uiVisibilityChanged")
    }

    function et() {
      return Ut
    }

    function kt(tt, pt) {
      Ut[tt] !== pt && (Ut = {
        ...Ut,
        [tt]: pt
      }, "nametag" === tt && Lt.b.set({
        areNametagsHidden: !pt
      }), Gt())
    }

    function mt() {
      Ut = bt(), Lt.b.set({
        areNametagsHidden: !1
      }), Gt()
    }
  },
  68392: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      HOLD_TIMEOUT_MS: () => et,
      ReplayViewer: () => mt
    });
    var Lt = ht(11620),
      Rt = ht(41108),
      At = ht(41096),
      bt = ht(41123),
      Ut = ht(7139),
      Gt = ht(55336);
    const et = 1e4,
      kt = new Set(["Dr"]);
    class mt {
      constructor(tt) {
        var pt;
        this.deps = tt, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (pt = tt.now) && void 0 !== pt ? pt : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Ut.nd.None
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
        return this.cropping ? Lt.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(tt, pt) {
        var ht, At, bt, Gt;
        const {
          client: et
        } = this.deps;
        if (!this.playback) {
          if (!et.setPlayback(!0)) throw new Error(Lt.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const kt = this.epoch;
        let mt;
        try {
          mt = await et.open(tt, (() => (0, Rt.d)(tt, pt)))
        } finally {
          this.loadingOpens--
        }
        if (kt !== this.epoch && "reloading" !== mt) throw new Error(Lt.b.coreStopped.text);
        if ("opening" !== mt) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const tt = function(tt) {
            switch (tt) {
              case "reloading":
                return null;
              case "stopped":
              case Ut.ad.ModuleTrap:
                return Lt.b.coreStopped;
              case Ut.ad.ModuleLoad:
                return Lt.b.viewerLoadFailed;
              case Ut.ad.TooLarge:
                return Lt.b.cantOpen
            }
          }(mt);
          if (null === tt) return;
          throw new Error(tt.text)
        }
        return this.rejectSave(new Error(Lt.b.saveClosed.text)), this.fileName = null !== (ht = null !== (At = pt.fileName) && void 0 !== At ? At : null === (bt = pt.fileHandle) || void 0 === bt ? void 0 : bt.name) && void 0 !== ht ? ht : null, this.fileHandle = null !== (Gt = pt.fileHandle) && void 0 !== Gt ? Gt : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((tt, pt) => {
          this.pendingOpen = {
            resolve: tt,
            reject: pt
          }
        }))
      }
      play() {
        this.holds.has("Dr") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Dr")
      }
      seek(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = this.lastView;
        null !== ht && (pt || tt < ht.Pm) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(tt, pt)
      }
      setSpeed(tt) {
        this.deps.client.setSpeed(tt)
      }
      setCameraMode(tt) {
        this.deps.client.setCameraMode(tt)
      }
      cycleCameraMode() {
        const tt = this.lastView;
        null !== tt && tt.state !== Ut.nd.None && this.setCameraMode(Gt.d[(Gt.d.indexOf(tt.cameraMode) + 1) % Gt.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(tt) {
        this.edited(this.deps.client.setKeyframe(tt))
      }
      moveKeyframe(tt, pt) {
        this.edited(this.deps.client.moveKeyframe(tt, pt))
      }
      deleteKeyframes(tt, pt) {
        this.edited(this.deps.client.deleteKeyframes(tt, pt))
      }
      setMark(tt) {
        this.edited(this.deps.client.setMark(tt))
      }
      crop(tt, pt) {
        return !(pt <= tt) && (null !== this.pendingSave ? (this.deps.notify(Lt.b.saveBusy), !1) : !!this.deps.client.crop(tt, pt) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Lt.b.saveBusy.text)) : new Promise(((tt, pt) => {
          const ht = {
            resolve: tt,
            reject: pt
          };
          this.pendingSave = ht, this.editsAtSave = this.edits, this.deps.client.save((0, Gt.e)()).then((tt => {
            this.pendingSave === ht && this.saveStarted(tt)
          }), (tt => {
            this.pendingSave === ht && this.rejectSave(tt instanceof Error ? tt : new Error(String(tt)))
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
      markSaved(tt, pt) {
        var ht, Lt;
        this.fileHandle = tt, this.fileName = null !== (ht = null !== (Lt = null === tt || void 0 === tt ? void 0 : tt.name) && void 0 !== Lt ? Lt : pt) && void 0 !== ht ? ht : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Lt.b.coreStopped.text)), this.rejectSave(new Error(Lt.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var tt, pt, ht;
        const Lt = this.deps.client.view(),
          Rt = Lt !== this.lastView;
        this.lastView = Lt, this.opening && null !== Lt && Lt.state !== Ut.nd.None && Lt.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, bt.e)()), this.cropAsked ? (this.cropAsked = !1, null !== Lt && Lt.state === Ut.nd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Lt && Lt.state !== Ut.nd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const At = 0 === this.settleFrames && 0 === (null !== (tt = null === (pt = (ht = this.deps).meshPending) || void 0 === pt ? void 0 : pt.call(ht)) && void 0 !== tt ? tt : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && At && this.release("opening"), this.holds.has("seek") && At && this.release("seek"), this.holds.has("crop") && !this.cropRunning && At && this.release("crop");
        const Gt = this.now();
        for (const [bt, Ut] of this.holds) !kt.has(bt) && Gt - Ut >= et && this.release(bt);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Rt && this.deps.onChange()
      }
      cropped() {
        (0, bt.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(tt) {
        switch (tt.reason) {
          case Ut.ad.TooLarge:
            break;
          case Ut.ad.Open:
          case Ut.ad.NothingStaged: {
            this.opening = !1, this.release("opening");
            const pt = (0, At.h)(tt.version) ? Lt.b.replayTooOld : Lt.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(pt), this.settleOpen(new Error(pt.text));
            break
          }
          case Ut.ad.Crop:
            if (tt.code === Ut.$c.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Lt.b.cropFailed);
            break;
          case Ut.ad.ModuleTrap:
          case Ut.ad.ModuleLoad:
          case Ut.ad.Port:
            this.moduleEnded(tt.reason === Ut.ad.ModuleTrap ? Lt.b.coreStopped : Lt.b.cantOpen);
            break;
          case Ut.ad.NotLive:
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
        const pt = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === pt || void 0 === pt || pt.resolve(tt)
      }
      saveFailed(tt) {
        this.rejectSave(new Error(tt ? Lt.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(tt) {
        tt && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Lt.b.cropBusy.text)) : this.deps.notify(Lt.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(tt) {
        const pt = this.pendingOpen;
        this.pendingOpen = null, null === tt ? null === pt || void 0 === pt || pt.resolve() : null === pt || void 0 === pt || pt.reject(tt)
      }
      rejectSave(tt) {
        const pt = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === pt || void 0 === pt || pt.reject(tt)
      }
      hold(tt) {
        const pt = 0 === this.holds.size;
        this.holds.set(tt, this.now()), pt && this.deps.setHoldDraws(!0)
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