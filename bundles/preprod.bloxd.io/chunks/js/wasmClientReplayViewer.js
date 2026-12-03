export const id = 80;
export const ids = [80];
export const modules = {
  40278: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => oU,
      c: () => WU
    });
    var tU = FU(721),
      aU = FU(34),
      gU = FU(10960);
    const pU = "replayFileKeptForReload",
      nU = "replayFileKeptForReloadAt",
      NU = "replayFileKeptForReloadTab",
      dU = 3e5,
      AU = 5e3;
    async function oU(UU, uU) {
      const FU = Date.now(),
        gU = {
          at: FU,
          bytes: UU,
          source: uU
        },
        dU = await Promise.race([(async () => await aU.e.setItem(nU, FU) && aU.e.setItem(pU, gU))(), (0, tU.X)(AU).then((() => !1))]);
      dU || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const oU = {
        at: FU,
        oo: dU
      };
      aU.i.setItem(NU, oU)
    }
    async function WU() {
      var UU;
      const uU = aU.i.getItem(NU);
      null !== uU && aU.i.removeItem(NU);
      const FU = Date.now(),
        tU = await aU.e.getItem(nU),
        AU = null !== uU && FU - uU.at <= dU,
        oU = null !== uU && tU === uU.at;
      let WU = null;
      if (null !== tU && (oU || ("number" !== typeof tU || FU - tU > dU)) && (WU = AU && oU && uU.oo ? await aU.e.getItem(pU) : null, await Promise.all([aU.e.removeItem(nU), aU.e.removeItem(pU)])), !AU) return null;
      if ((null === (UU = WU) || void 0 === UU ? void 0 : UU.at) !== uU.at) throw new Error(gU.b.replayNotKept.text);
      return {
        bytes: WU.bytes,
        source: WU.source
      }
    }
  },
  40262: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU,
      f: () => gU,
      g: () => aU
    });
    const tU = [9];

    function aU(UU) {
      return tU.includes(UU)
    }

    function gU(UU) {
      return null !== UU && UU >= 3 && UU < tU[0]
    }
  },
  40293: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      h: () => aU
    });
    const tU = "data-replay-ui-active",
      aU = [{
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
  40300: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU,
      f: () => oU,
      g: () => AU
    });
    var tU = FU(22),
      aU = FU(25),
      gU = FU(40293);

    function pU() {
      const UU = {};
      for (const {
          group: uU
        }
        of gU.h) UU[uU] = !0;
      return UU
    }
    let nU = pU();

    function NU() {
      aU.h.ao("replayViewer|uiVisibilityChanged")
    }

    function dU() {
      return nU
    }

    function AU(UU, uU) {
      nU[UU] !== uU && (nU = {
        ...nU,
        [UU]: uU
      }, "nametag" === UU && tU.d.set({
        areNametagsHidden: !uU
      }), NU())
    }

    function oU() {
      nU = pU(), tU.d.set({
        areNametagsHidden: !1
      }), NU()
    }
  },
  67256: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      HOLD_TIMEOUT_MS: () => dU,
      ReplayViewer: () => oU
    });
    var tU = FU(10960),
      aU = FU(40278),
      gU = FU(40262),
      pU = FU(40300),
      nU = FU(6432),
      NU = FU(54256);
    const dU = 1e4,
      AU = new Set(["Zx"]);
    class oU {
      constructor(UU) {
        var uU;
        this.deps = UU, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (uU = UU.now) && void 0 !== uU ? uU : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== nU.md.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get ld() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? tU.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(UU, uU) {
        var FU, gU, pU, NU;
        const {
          client: dU
        } = this.deps;
        if (!this.playback) {
          if (!dU.setPlayback(!0)) throw new Error(tU.b.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const AU = this.epoch;
        let oU;
        try {
          oU = await dU.open(UU, (() => (0, aU.b)(UU, uU)))
        } finally {
          this.loadingOpens--
        }
        if (AU !== this.epoch && "reloading" !== oU) throw new Error(tU.b.coreStopped.text);
        if ("opening" !== oU) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const UU = function(UU) {
            switch (UU) {
              case "reloading":
                return null;
              case "stopped":
              case nU.cd.ModuleTrap:
                return tU.b.coreStopped;
              case nU.cd.ModuleLoad:
                return tU.b.viewerLoadFailed;
              case nU.cd.TooLarge:
                return tU.b.cantOpen
            }
          }(oU);
          if (null === UU) return;
          throw new Error(UU.text)
        }
        return this.rejectSave(new Error(tU.b.saveClosed.text)), this.fileName = null !== (FU = null !== (gU = uU.fileName) && void 0 !== gU ? gU : null === (pU = uU.fileHandle) || void 0 === pU ? void 0 : pU.name) && void 0 !== FU ? FU : null, this.fileHandle = null !== (NU = uU.fileHandle) && void 0 !== NU ? NU : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((UU, uU) => {
          this.pendingOpen = {
            resolve: UU,
            reject: uU
          }
        }))
      }
      play() {
        this.holds.has("Zx") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Zx")
      }
      seek(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = this.lastView;
        null !== FU && (uU || UU < FU.Bo) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(UU, uU)
      }
      setSpeed(UU) {
        this.deps.client.setSpeed(UU)
      }
      setCameraMode(UU) {
        this.deps.client.setCameraMode(UU)
      }
      cycleCameraMode() {
        const UU = this.lastView;
        null !== UU && UU.state !== nU.md.None && this.setCameraMode(NU.c[(NU.c.indexOf(UU.cameraMode) + 1) % NU.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(UU) {
        this.edited(this.deps.client.setKeyframe(UU))
      }
      moveKeyframe(UU, uU) {
        this.edited(this.deps.client.moveKeyframe(UU, uU))
      }
      deleteKeyframes(UU, uU) {
        this.edited(this.deps.client.deleteKeyframes(UU, uU))
      }
      setMark(UU) {
        this.edited(this.deps.client.setMark(UU))
      }
      crop(UU, uU) {
        return !(uU <= UU) && (null !== this.pendingSave ? (this.deps.notify(tU.b.saveBusy), !1) : !!this.deps.client.crop(UU, uU) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(tU.b.saveBusy.text)) : new Promise(((UU, uU) => {
          const FU = {
            resolve: UU,
            reject: uU
          };
          this.pendingSave = FU, this.editsAtSave = this.edits, this.deps.client.save((0, NU.d)()).then((UU => {
            this.pendingSave === FU && this.saveStarted(UU)
          }), (UU => {
            this.pendingSave === FU && this.rejectSave(UU instanceof Error ? UU : new Error(String(UU)))
          }))
        }))
      }
      saveStarted(UU) {
        switch (UU) {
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
      markSaved(UU, uU) {
        var FU, tU;
        this.fileHandle = UU, this.fileName = null !== (FU = null !== (tU = null === UU || void 0 === UU ? void 0 : UU.name) && void 0 !== tU ? tU : uU) && void 0 !== FU ? FU : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(tU.b.coreStopped.text)), this.rejectSave(new Error(tU.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var UU, uU, FU;
        const tU = this.deps.client.view(),
          aU = tU !== this.lastView;
        this.lastView = tU, this.opening && null !== tU && tU.state !== nU.md.None && tU.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, pU.f)()), this.cropAsked ? (this.cropAsked = !1, null !== tU && tU.state === nU.md.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== tU && tU.state !== nU.md.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const gU = 0 === this.settleFrames && 0 === (null !== (UU = null === (uU = (FU = this.deps).meshPending) || void 0 === uU ? void 0 : uU.call(FU)) && void 0 !== UU ? UU : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && gU && this.release("opening"), this.holds.has("seek") && gU && this.release("seek"), this.holds.has("crop") && !this.cropRunning && gU && this.release("crop");
        const NU = this.now();
        for (const [pU, nU] of this.holds) !AU.has(pU) && NU - nU >= dU && this.release(pU);
        this.saveRefused && !this.cropping && this.saveFailed(!1), aU && this.deps.onChange()
      }
      cropped() {
        (0, pU.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(UU) {
        switch (UU.reason) {
          case nU.cd.TooLarge:
            break;
          case nU.cd.Open:
          case nU.cd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const uU = (0, gU.f)(UU.version) ? tU.b.replayTooOld : tU.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(uU), this.settleOpen(new Error(uU.text));
            break
          }
          case nU.cd.Crop:
            if (UU.code === nU.bd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(tU.b.cropFailed);
            break;
          case nU.cd.ModuleTrap:
          case nU.cd.ModuleLoad:
          case nU.cd.Port:
            this.moduleEnded(UU.reason === nU.cd.ModuleTrap ? tU.b.coreStopped : tU.b.cantOpen);
            break;
          case nU.cd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${UU.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(UU) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(UU), this.settleOpen(new Error(UU.text))
      }
      saveDone(UU) {
        const uU = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === uU || void 0 === uU || uU.resolve(UU)
      }
      saveFailed(UU) {
        this.rejectSave(new Error(UU ? tU.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(UU) {
        UU && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(tU.b.cropBusy.text)) : this.deps.notify(tU.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(UU) {
        const uU = this.pendingOpen;
        this.pendingOpen = null, null === UU ? null === uU || void 0 === uU || uU.resolve() : null === uU || void 0 === uU || uU.reject(UU)
      }
      rejectSave(UU) {
        const uU = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === uU || void 0 === uU || uU.reject(UU)
      }
      hold(UU) {
        const uU = 0 === this.holds.size;
        this.holds.set(UU, this.now()), uU && this.deps.setHoldDraws(!0)
      }
      release(UU) {
        this.holds.delete(UU) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);