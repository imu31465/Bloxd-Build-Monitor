export const id = 82;
export const ids = [82];
export const modules = {
  40852: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => gP,
      c: () => jP
    });
    var AP = RP(766),
      fP = RP(36),
      sP = RP(11319);
    const SP = "replayFileKeptForReload",
      GP = "replayFileKeptForReloadAt",
      lP = "replayFileKeptForReloadTab",
      wP = 3e5,
      IP = 5e3;
    async function gP(PP, JP) {
      const RP = Date.now(),
        sP = {
          at: RP,
          bytes: PP,
          source: JP
        },
        wP = await Promise.race([(async () => await fP.g.setItem(GP, RP) && fP.g.setItem(SP, sP))(), (0, AP.P)(IP).then((() => !1))]);
      wP || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const gP = {
        at: RP,
        jg: wP
      };
      fP.j.setItem(lP, gP)
    }
    async function jP() {
      var PP;
      const JP = fP.j.getItem(lP);
      null !== JP && fP.j.removeItem(lP);
      const RP = Date.now(),
        AP = await fP.g.getItem(GP),
        IP = null !== JP && RP - JP.at <= wP,
        gP = null !== JP && AP === JP.at;
      let jP = null;
      if (null !== AP && (gP || ("number" !== typeof AP || RP - AP > wP)) && (jP = IP && gP && JP.jg ? await fP.g.getItem(SP) : null, await Promise.all([fP.g.removeItem(GP), fP.g.removeItem(SP)])), !IP) return null;
      if ((null === (PP = jP) || void 0 === PP ? void 0 : PP.at) !== JP.at) throw new Error(sP.d.replayNotKept.text);
      return {
        bytes: jP.bytes,
        source: jP.source
      }
    }
  },
  40834: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      h: () => sP,
      j: () => fP
    });
    const AP = [9];

    function fP(PP) {
      return AP.includes(PP)
    }

    function sP(PP) {
      return null !== PP && PP >= 3 && PP < AP[0]
    }
  },
  40862: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      g: () => fP
    });
    const AP = "data-replay-ui-active",
      fP = [{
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
  40867: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => wP,
      e: () => gP,
      i: () => IP
    });
    var AP = RP(16),
      fP = RP(23),
      sP = RP(40862);

    function SP() {
      const PP = {};
      for (const {
          group: JP
        }
        of sP.g) PP[JP] = !0;
      return PP
    }
    let GP = SP();

    function lP() {
      fP.m.lg("replayViewer|uiVisibilityChanged")
    }

    function wP() {
      return GP
    }

    function IP(PP, JP) {
      GP[PP] !== JP && (GP = {
        ...GP,
        [PP]: JP
      }, "nametag" === PP && AP.e.set({
        areNametagsHidden: !JP
      }), lP())
    }

    function gP() {
      GP = SP(), AP.e.set({
        areNametagsHidden: !1
      }), lP()
    }
  },
  68213: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      HOLD_TIMEOUT_MS: () => wP,
      ReplayViewer: () => gP
    });
    var AP = RP(11319),
      fP = RP(40852),
      sP = RP(40834),
      SP = RP(40867),
      GP = RP(6846),
      lP = RP(55233);
    const wP = 1e4,
      IP = new Set(["xy"]);
    class gP {
      constructor(PP) {
        var JP;
        this.deps = PP, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (JP = PP.now) && void 0 !== JP ? JP : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== GP.id.None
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
        return this.cropping ? AP.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(PP, JP) {
        var RP, sP, SP, lP;
        const {
          client: wP
        } = this.deps;
        if (!this.playback) {
          if (!wP.setPlayback(!0)) throw new Error(AP.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const IP = this.epoch;
        let gP;
        try {
          gP = await wP.open(PP, (() => (0, fP.b)(PP, JP)))
        } finally {
          this.loadingOpens--
        }
        if (IP !== this.epoch && "reloading" !== gP) throw new Error(AP.d.coreStopped.text);
        if ("opening" !== gP) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const PP = function(PP) {
            switch (PP) {
              case "reloading":
                return null;
              case "stopped":
              case GP.ad.ModuleTrap:
                return AP.d.coreStopped;
              case GP.ad.ModuleLoad:
                return AP.d.viewerLoadFailed;
              case GP.ad.TooLarge:
                return AP.d.cantOpen
            }
          }(gP);
          if (null === PP) return;
          throw new Error(PP.text)
        }
        return this.rejectSave(new Error(AP.d.saveClosed.text)), this.fileName = null !== (RP = null !== (sP = JP.fileName) && void 0 !== sP ? sP : null === (SP = JP.fileHandle) || void 0 === SP ? void 0 : SP.name) && void 0 !== RP ? RP : null, this.fileHandle = null !== (lP = JP.fileHandle) && void 0 !== lP ? lP : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((PP, JP) => {
          this.pendingOpen = {
            resolve: PP,
            reject: JP
          }
        }))
      }
      play() {
        this.holds.has("xy") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("xy")
      }
      seek(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = this.lastView;
        null !== RP && (JP || PP < RP.cg) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(PP, JP)
      }
      setSpeed(PP) {
        this.deps.client.setSpeed(PP)
      }
      setCameraMode(PP) {
        this.deps.client.setCameraMode(PP)
      }
      cycleCameraMode() {
        const PP = this.lastView;
        null !== PP && PP.state !== GP.id.None && this.setCameraMode(lP.b[(lP.b.indexOf(PP.cameraMode) + 1) % lP.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(PP) {
        this.edited(this.deps.client.setKeyframe(PP))
      }
      moveKeyframe(PP, JP) {
        this.edited(this.deps.client.moveKeyframe(PP, JP))
      }
      deleteKeyframes(PP, JP) {
        this.edited(this.deps.client.deleteKeyframes(PP, JP))
      }
      setMark(PP) {
        this.edited(this.deps.client.setMark(PP))
      }
      crop(PP, JP) {
        return !(JP <= PP) && (null !== this.pendingSave ? (this.deps.notify(AP.d.saveBusy), !1) : !!this.deps.client.crop(PP, JP) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(AP.d.saveBusy.text)) : new Promise(((PP, JP) => {
          const RP = {
            resolve: PP,
            reject: JP
          };
          this.pendingSave = RP, this.editsAtSave = this.edits, this.deps.client.save((0, lP.e)()).then((PP => {
            this.pendingSave === RP && this.saveStarted(PP)
          }), (PP => {
            this.pendingSave === RP && this.rejectSave(PP instanceof Error ? PP : new Error(String(PP)))
          }))
        }))
      }
      saveStarted(PP) {
        switch (PP) {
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
      markSaved(PP, JP) {
        var RP, AP;
        this.fileHandle = PP, this.fileName = null !== (RP = null !== (AP = null === PP || void 0 === PP ? void 0 : PP.name) && void 0 !== AP ? AP : JP) && void 0 !== RP ? RP : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(AP.d.coreStopped.text)), this.rejectSave(new Error(AP.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var PP, JP, RP;
        const AP = this.deps.client.view(),
          fP = AP !== this.lastView;
        this.lastView = AP, this.opening && null !== AP && AP.state !== GP.id.None && AP.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, SP.e)()), this.cropAsked ? (this.cropAsked = !1, null !== AP && AP.state === GP.id.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== AP && AP.state !== GP.id.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const sP = 0 === this.settleFrames && 0 === (null !== (PP = null === (JP = (RP = this.deps).meshPending) || void 0 === JP ? void 0 : JP.call(RP)) && void 0 !== PP ? PP : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && sP && this.release("opening"), this.holds.has("seek") && sP && this.release("seek"), this.holds.has("crop") && !this.cropRunning && sP && this.release("crop");
        const lP = this.now();
        for (const [SP, GP] of this.holds) !IP.has(SP) && lP - GP >= wP && this.release(SP);
        this.saveRefused && !this.cropping && this.saveFailed(!1), fP && this.deps.onChange()
      }
      cropped() {
        (0, SP.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(PP) {
        switch (PP.reason) {
          case GP.ad.TooLarge:
            break;
          case GP.ad.Open:
          case GP.ad.NothingStaged: {
            this.opening = !1, this.release("opening");
            const JP = (0, sP.h)(PP.version) ? AP.d.replayTooOld : AP.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(JP), this.settleOpen(new Error(JP.text));
            break
          }
          case GP.ad.Crop:
            if (PP.code === GP.Zc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(AP.d.cropFailed);
            break;
          case GP.ad.ModuleTrap:
          case GP.ad.ModuleLoad:
          case GP.ad.Port:
            this.moduleEnded(PP.reason === GP.ad.ModuleTrap ? AP.d.coreStopped : AP.d.cantOpen);
            break;
          case GP.ad.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${PP.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(PP) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(PP), this.settleOpen(new Error(PP.text))
      }
      saveDone(PP) {
        const JP = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === JP || void 0 === JP || JP.resolve(PP)
      }
      saveFailed(PP) {
        this.rejectSave(new Error(PP ? AP.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(PP) {
        PP && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(AP.d.cropBusy.text)) : this.deps.notify(AP.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(PP) {
        const JP = this.pendingOpen;
        this.pendingOpen = null, null === PP ? null === JP || void 0 === JP || JP.resolve() : null === JP || void 0 === JP || JP.reject(PP)
      }
      rejectSave(PP) {
        const JP = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === JP || void 0 === JP || JP.reject(PP)
      }
      hold(PP) {
        const JP = 0 === this.holds.size;
        this.holds.set(PP, this.now()), JP && this.deps.setHoldDraws(!0)
      }
      release(PP) {
        this.holds.delete(PP) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);