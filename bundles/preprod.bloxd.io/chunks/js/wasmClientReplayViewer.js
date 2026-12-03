export const id = 80;
export const ids = [80];
export const modules = {
  40119: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI,
      f: () => cI
    });
    var WI = sI(744),
      QI = sI(43),
      TI = sI(10966);
    const eI = "replayFileKeptForReload",
      gI = "replayFileKeptForReloadAt",
      MI = "replayFileKeptForReloadTab",
      OI = 3e5,
      lI = 5e3;
    async function AI(II, RI) {
      const sI = Date.now(),
        TI = {
          at: sI,
          bytes: II,
          source: RI
        },
        OI = await Promise.race([(async () => await QI.i.setItem(gI, sI) && QI.i.setItem(eI, TI))(), (0, WI.V)(lI).then((() => !1))]);
      OI || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const AI = {
        at: sI,
        gA: OI
      };
      QI.n.setItem(MI, AI)
    }
    async function cI() {
      var II;
      const RI = QI.n.getItem(MI);
      null !== RI && QI.n.removeItem(MI);
      const sI = Date.now(),
        WI = await QI.i.getItem(gI),
        lI = null !== RI && sI - RI.at <= OI,
        AI = null !== RI && WI === RI.at;
      let cI = null;
      if (null !== WI && (AI || ("number" !== typeof WI || sI - WI > OI)) && (cI = lI && AI && RI.gA ? await QI.i.getItem(eI) : null, await Promise.all([QI.i.removeItem(gI), QI.i.removeItem(eI)])), !lI) return null;
      if ((null === (II = cI) || void 0 === II ? void 0 : II.at) !== RI.at) throw new Error(TI.d.replayNotKept.text);
      return {
        bytes: cI.bytes,
        source: cI.source
      }
    }
  },
  40101: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI,
      h: () => TI,
      i: () => QI
    });
    const WI = [9];

    function QI(II) {
      return WI.includes(II)
    }

    function TI(II) {
      return null !== II && II >= 3 && II < WI[0]
    }
  },
  40128: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI,
      f: () => QI
    });
    const WI = "data-replay-ui-active",
      QI = [{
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
  40136: (II, RI, sI) => {
    sI.d(RI, {
      d: () => OI,
      f: () => AI,
      h: () => lI
    });
    var WI = sI(30),
      QI = sI(35),
      TI = sI(40128);

    function eI() {
      const II = {};
      for (const {
          group: RI
        }
        of TI.f) II[RI] = !0;
      return II
    }
    let gI = eI();

    function MI() {
      QI.m.QA("replayViewer|uiVisibilityChanged")
    }

    function OI() {
      return gI
    }

    function lI(II, RI) {
      gI[II] !== RI && (gI = {
        ...gI,
        [II]: RI
      }, "nametag" === II && WI.b.set({
        areNametagsHidden: !RI
      }), MI())
    }

    function AI() {
      gI = eI(), WI.b.set({
        areNametagsHidden: !1
      }), MI()
    }
  },
  67037: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      HOLD_TIMEOUT_MS: () => OI,
      ReplayViewer: () => AI
    });
    var WI = sI(10966),
      QI = sI(40119),
      TI = sI(40101),
      eI = sI(40136),
      gI = sI(6446),
      MI = sI(53999);
    const OI = 1e4,
      lI = new Set(["XJ"]);
    class AI {
      constructor(II) {
        var RI;
        this.deps = II, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (RI = II.now) && void 0 !== RI ? RI : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== gI.xd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get GO() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? WI.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(II, RI) {
        var sI, TI, eI, MI;
        const {
          client: OI
        } = this.deps;
        if (!this.playback) {
          if (!OI.setPlayback(!0)) throw new Error(WI.d.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const lI = this.epoch;
        let AI;
        try {
          AI = await OI.open(II, (() => (0, QI.c)(II, RI)))
        } finally {
          this.loadingOpens--
        }
        if (lI !== this.epoch && "reloading" !== AI) throw new Error(WI.d.coreStopped.text);
        if ("opening" !== AI) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const II = function(II) {
            switch (II) {
              case "reloading":
                return null;
              case "stopped":
              case gI.od.ModuleTrap:
                return WI.d.coreStopped;
              case gI.od.ModuleLoad:
                return WI.d.viewerLoadFailed;
              case gI.od.TooLarge:
                return WI.d.cantOpen
            }
          }(AI);
          if (null === II) return;
          throw new Error(II.text)
        }
        return this.rejectSave(new Error(WI.d.saveClosed.text)), this.fileName = null !== (sI = null !== (TI = RI.fileName) && void 0 !== TI ? TI : null === (eI = RI.fileHandle) || void 0 === eI ? void 0 : eI.name) && void 0 !== sI ? sI : null, this.fileHandle = null !== (MI = RI.fileHandle) && void 0 !== MI ? MI : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((II, RI) => {
          this.pendingOpen = {
            resolve: II,
            reject: RI
          }
        }))
      }
      play() {
        this.holds.has("XJ") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("XJ")
      }
      seek(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = this.lastView;
        null !== sI && (RI || II < sI.nA) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(II, RI)
      }
      setSpeed(II) {
        this.deps.client.setSpeed(II)
      }
      setCameraMode(II) {
        this.deps.client.setCameraMode(II)
      }
      cycleCameraMode() {
        const II = this.lastView;
        null !== II && II.state !== gI.xd.None && this.setCameraMode(MI.c[(MI.c.indexOf(II.cameraMode) + 1) % MI.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(II) {
        this.edited(this.deps.client.setKeyframe(II))
      }
      moveKeyframe(II, RI) {
        this.edited(this.deps.client.moveKeyframe(II, RI))
      }
      deleteKeyframes(II, RI) {
        this.edited(this.deps.client.deleteKeyframes(II, RI))
      }
      setMark(II) {
        this.edited(this.deps.client.setMark(II))
      }
      crop(II, RI) {
        return !(RI <= II) && (null !== this.pendingSave ? (this.deps.notify(WI.d.saveBusy), !1) : !!this.deps.client.crop(II, RI) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(WI.d.saveBusy.text)) : new Promise(((II, RI) => {
          const sI = {
            resolve: II,
            reject: RI
          };
          this.pendingSave = sI, this.editsAtSave = this.edits, this.deps.client.save((0, MI.g)()).then((II => {
            this.pendingSave === sI && this.saveStarted(II)
          }), (II => {
            this.pendingSave === sI && this.rejectSave(II instanceof Error ? II : new Error(String(II)))
          }))
        }))
      }
      saveStarted(II) {
        switch (II) {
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
      markSaved(II, RI) {
        var sI, WI;
        this.fileHandle = II, this.fileName = null !== (sI = null !== (WI = null === II || void 0 === II ? void 0 : II.name) && void 0 !== WI ? WI : RI) && void 0 !== sI ? sI : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(WI.d.coreStopped.text)), this.rejectSave(new Error(WI.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var II, RI, sI;
        const WI = this.deps.client.view(),
          QI = WI !== this.lastView;
        this.lastView = WI, this.opening && null !== WI && WI.state !== gI.xd.None && WI.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, eI.f)()), this.cropAsked ? (this.cropAsked = !1, null !== WI && WI.state === gI.xd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== WI && WI.state !== gI.xd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const TI = 0 === this.settleFrames && 0 === (null !== (II = null === (RI = (sI = this.deps).meshPending) || void 0 === RI ? void 0 : RI.call(sI)) && void 0 !== II ? II : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && TI && this.release("opening"), this.holds.has("seek") && TI && this.release("seek"), this.holds.has("crop") && !this.cropRunning && TI && this.release("crop");
        const MI = this.now();
        for (const [eI, gI] of this.holds) !lI.has(eI) && MI - gI >= OI && this.release(eI);
        this.saveRefused && !this.cropping && this.saveFailed(!1), QI && this.deps.onChange()
      }
      cropped() {
        (0, eI.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(II) {
        switch (II.reason) {
          case gI.od.TooLarge:
            break;
          case gI.od.Open:
          case gI.od.NothingStaged: {
            this.opening = !1, this.release("opening");
            const RI = (0, TI.h)(II.version) ? WI.d.replayTooOld : WI.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(RI), this.settleOpen(new Error(RI.text));
            break
          }
          case gI.od.Crop:
            if (II.code === gI.kd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(WI.d.cropFailed);
            break;
          case gI.od.ModuleTrap:
          case gI.od.ModuleLoad:
          case gI.od.Port:
            this.moduleEnded(II.reason === gI.od.ModuleTrap ? WI.d.coreStopped : WI.d.cantOpen);
            break;
          case gI.od.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${II.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(II) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(II), this.settleOpen(new Error(II.text))
      }
      saveDone(II) {
        const RI = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === RI || void 0 === RI || RI.resolve(II)
      }
      saveFailed(II) {
        this.rejectSave(new Error(II ? WI.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(II) {
        II && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(WI.d.cropBusy.text)) : this.deps.notify(WI.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(II) {
        const RI = this.pendingOpen;
        this.pendingOpen = null, null === II ? null === RI || void 0 === RI || RI.resolve() : null === RI || void 0 === RI || RI.reject(II)
      }
      rejectSave(II) {
        const RI = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === RI || void 0 === RI || RI.reject(II)
      }
      hold(II) {
        const RI = 0 === this.holds.size;
        this.holds.set(II, this.now()), RI && this.deps.setHoldDraws(!0)
      }
      release(II) {
        this.holds.delete(II) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);