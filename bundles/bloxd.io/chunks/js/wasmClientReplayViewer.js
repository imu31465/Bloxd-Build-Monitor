export const id = 82;
export const ids = [82];
export const modules = {
  41135: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN,
      g: () => dN
    });
    var tN = eN(742),
      ON = eN(40),
      VN = eN(11812);
    const uN = "replayFileKeptForReload",
      KN = "replayFileKeptForReloadAt",
      HN = "replayFileKeptForReloadTab",
      FN = 3e5,
      fN = 5e3;
    async function rN(NN, nN) {
      const eN = Date.now(),
        VN = {
          at: eN,
          bytes: NN,
          source: nN
        },
        FN = await Promise.race([(async () => await ON.e.setItem(KN, eN) && ON.e.setItem(uN, VN))(), (0, tN.P)(fN).then((() => !1))]);
      FN || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const rN = {
        at: eN,
        jr: FN
      };
      ON.i.setItem(HN, rN)
    }
    async function dN() {
      var NN;
      const nN = ON.i.getItem(HN);
      null !== nN && ON.i.removeItem(HN);
      const eN = Date.now(),
        tN = await ON.e.getItem(KN),
        fN = null !== nN && eN - nN.at <= FN,
        rN = null !== nN && tN === nN.at;
      let dN = null;
      if (null !== tN && (rN || ("number" !== typeof tN || eN - tN > FN)) && (dN = fN && rN && nN.jr ? await ON.e.getItem(uN) : null, await Promise.all([ON.e.removeItem(KN), ON.e.removeItem(uN)])), !fN) return null;
      if ((null === (NN = dN) || void 0 === NN ? void 0 : NN.at) !== nN.at) throw new Error(VN.e.replayNotKept.text);
      return {
        bytes: dN.bytes,
        source: dN.source
      }
    }
  },
  41118: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      d: () => VN,
      f: () => ON
    });
    const tN = [9];

    function ON(NN) {
      return tN.includes(NN)
    }

    function VN(NN) {
      return null !== NN && NN >= 3 && NN < tN[0]
    }
  },
  41147: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      g: () => ON
    });
    const tN = "data-replay-ui-active",
      ON = [{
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
  41151: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN,
      f: () => rN,
      g: () => fN
    });
    var tN = eN(21),
      ON = eN(27),
      VN = eN(41147);

    function uN() {
      const NN = {};
      for (const {
          group: nN
        }
        of VN.g) NN[nN] = !0;
      return NN
    }
    let KN = uN();

    function HN() {
      ON.k.dr("replayViewer|uiVisibilityChanged")
    }

    function FN() {
      return KN
    }

    function fN(NN, nN) {
      KN[NN] !== nN && (KN = {
        ...KN,
        [NN]: nN
      }, "nametag" === NN && tN.d.set({
        areNametagsHidden: !nN
      }), HN())
    }

    function rN() {
      KN = uN(), tN.d.set({
        areNametagsHidden: !1
      }), HN()
    }
  },
  68482: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      HOLD_TIMEOUT_MS: () => FN,
      ReplayViewer: () => rN
    });
    var tN = eN(11812),
      ON = eN(41135),
      VN = eN(41118),
      uN = eN(41151),
      KN = eN(7215),
      HN = eN(55336);
    const FN = 1e4,
      fN = new Set(["cB"]);
    class rN {
      constructor(NN) {
        var nN;
        this.deps = NN, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (nN = NN.now) && void 0 !== nN ? nN : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== KN.vd.None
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
        return this.cropping ? tN.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(NN, nN) {
        var eN, VN, uN, HN;
        const {
          client: FN
        } = this.deps;
        if (!this.playback) {
          if (!FN.setPlayback(!0)) throw new Error(tN.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const fN = this.epoch;
        let rN;
        try {
          rN = await FN.open(NN, (() => (0, ON.c)(NN, nN)))
        } finally {
          this.loadingOpens--
        }
        if (fN !== this.epoch && "reloading" !== rN) throw new Error(tN.e.coreStopped.text);
        if ("opening" !== rN) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const NN = function(NN) {
            switch (NN) {
              case "reloading":
                return null;
              case "stopped":
              case KN.ld.ModuleTrap:
                return tN.e.coreStopped;
              case KN.ld.ModuleLoad:
                return tN.e.viewerLoadFailed;
              case KN.ld.TooLarge:
                return tN.e.cantOpen
            }
          }(rN);
          if (null === NN) return;
          throw new Error(NN.text)
        }
        return this.rejectSave(new Error(tN.e.saveClosed.text)), this.fileName = null !== (eN = null !== (VN = nN.fileName) && void 0 !== VN ? VN : null === (uN = nN.fileHandle) || void 0 === uN ? void 0 : uN.name) && void 0 !== eN ? eN : null, this.fileHandle = null !== (HN = nN.fileHandle) && void 0 !== HN ? HN : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((NN, nN) => {
          this.pendingOpen = {
            resolve: NN,
            reject: nN
          }
        }))
      }
      play() {
        this.holds.has("cB") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("cB")
      }
      seek(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = this.lastView;
        null !== eN && (nN || NN < eN.kr) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(NN, nN)
      }
      setSpeed(NN) {
        this.deps.client.setSpeed(NN)
      }
      setCameraMode(NN) {
        this.deps.client.setCameraMode(NN)
      }
      cycleCameraMode() {
        const NN = this.lastView;
        null !== NN && NN.state !== KN.vd.None && this.setCameraMode(HN.d[(HN.d.indexOf(NN.cameraMode) + 1) % HN.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(NN) {
        this.edited(this.deps.client.setKeyframe(NN))
      }
      moveKeyframe(NN, nN) {
        this.edited(this.deps.client.moveKeyframe(NN, nN))
      }
      deleteKeyframes(NN, nN) {
        this.edited(this.deps.client.deleteKeyframes(NN, nN))
      }
      setMark(NN) {
        this.edited(this.deps.client.setMark(NN))
      }
      crop(NN, nN) {
        return !(nN <= NN) && (null !== this.pendingSave ? (this.deps.notify(tN.e.saveBusy), !1) : !!this.deps.client.crop(NN, nN) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(tN.e.saveBusy.text)) : new Promise(((NN, nN) => {
          const eN = {
            resolve: NN,
            reject: nN
          };
          this.pendingSave = eN, this.editsAtSave = this.edits, this.deps.client.save((0, HN.e)()).then((NN => {
            this.pendingSave === eN && this.saveStarted(NN)
          }), (NN => {
            this.pendingSave === eN && this.rejectSave(NN instanceof Error ? NN : new Error(String(NN)))
          }))
        }))
      }
      saveStarted(NN) {
        switch (NN) {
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
      markSaved(NN, nN) {
        var eN, tN;
        this.fileHandle = NN, this.fileName = null !== (eN = null !== (tN = null === NN || void 0 === NN ? void 0 : NN.name) && void 0 !== tN ? tN : nN) && void 0 !== eN ? eN : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(tN.e.coreStopped.text)), this.rejectSave(new Error(tN.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var NN, nN, eN;
        const tN = this.deps.client.view(),
          ON = tN !== this.lastView;
        this.lastView = tN, this.opening && null !== tN && tN.state !== KN.vd.None && tN.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, uN.f)()), this.cropAsked ? (this.cropAsked = !1, null !== tN && tN.state === KN.vd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== tN && tN.state !== KN.vd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const VN = 0 === this.settleFrames && 0 === (null !== (NN = null === (nN = (eN = this.deps).meshPending) || void 0 === nN ? void 0 : nN.call(eN)) && void 0 !== NN ? NN : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && VN && this.release("opening"), this.holds.has("seek") && VN && this.release("seek"), this.holds.has("crop") && !this.cropRunning && VN && this.release("crop");
        const HN = this.now();
        for (const [uN, KN] of this.holds) !fN.has(uN) && HN - KN >= FN && this.release(uN);
        this.saveRefused && !this.cropping && this.saveFailed(!1), ON && this.deps.onChange()
      }
      cropped() {
        (0, uN.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(NN) {
        switch (NN.reason) {
          case KN.ld.TooLarge:
            break;
          case KN.ld.Open:
          case KN.ld.NothingStaged: {
            this.opening = !1, this.release("opening");
            const nN = (0, VN.d)(NN.version) ? tN.e.replayTooOld : tN.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(nN), this.settleOpen(new Error(nN.text));
            break
          }
          case KN.ld.Crop:
            if (NN.code === KN.jd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(tN.e.cropFailed);
            break;
          case KN.ld.ModuleTrap:
          case KN.ld.ModuleLoad:
          case KN.ld.Port:
            this.moduleEnded(NN.reason === KN.ld.ModuleTrap ? tN.e.coreStopped : tN.e.cantOpen);
            break;
          case KN.ld.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${NN.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(NN) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(NN), this.settleOpen(new Error(NN.text))
      }
      saveDone(NN) {
        const nN = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === nN || void 0 === nN || nN.resolve(NN)
      }
      saveFailed(NN) {
        this.rejectSave(new Error(NN ? tN.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(NN) {
        NN && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(tN.e.cropBusy.text)) : this.deps.notify(tN.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(NN) {
        const nN = this.pendingOpen;
        this.pendingOpen = null, null === NN ? null === nN || void 0 === nN || nN.resolve() : null === nN || void 0 === nN || nN.reject(NN)
      }
      rejectSave(NN) {
        const nN = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === nN || void 0 === nN || nN.reject(NN)
      }
      hold(NN) {
        const nN = 0 === this.holds.size;
        this.holds.set(NN, this.now()), nN && this.deps.setHoldDraws(!0)
      }
      release(NN) {
        this.holds.delete(NN) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);