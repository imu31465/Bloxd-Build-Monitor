export const id = 77;
export const ids = [77];
export const modules = {
  39865: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => cV,
      e: () => bV
    });
    var tV = PV(674),
      pV = PV(42),
      fV = PV(10712);
    const IV = "replayFileKeptForReload",
      SV = "replayFileKeptForReloadAt",
      gV = "replayFileKeptForReloadTab",
      jV = 3e5,
      ZV = 5e3;
    async function cV(VV, XV) {
      const PV = Date.now(),
        fV = {
          at: PV,
          bytes: VV,
          source: XV
        },
        jV = await Promise.race([(async () => await pV.i.setItem(SV, PV) && pV.i.setItem(IV, fV))(), (0, tV.U)(ZV).then((() => !1))]);
      jV || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const cV = {
        at: PV,
        Pc: jV
      };
      pV.p.setItem(gV, cV)
    }
    async function bV() {
      var VV;
      const XV = pV.p.getItem(gV);
      null !== XV && pV.p.removeItem(gV);
      const PV = Date.now(),
        tV = await pV.i.getItem(SV),
        ZV = null !== XV && PV - XV.at <= jV,
        cV = null !== XV && tV === XV.at;
      let bV = null;
      if (null !== tV && (cV || ("number" !== typeof tV || PV - tV > jV)) && (bV = ZV && cV && XV.Pc ? await pV.i.getItem(IV) : null, await Promise.all([pV.i.removeItem(SV), pV.i.removeItem(IV)])), !ZV) return null;
      if ((null === (VV = bV) || void 0 === VV ? void 0 : VV.at) !== XV.at) throw new Error(fV.e.replayNotKept.text);
      return {
        bytes: bV.bytes,
        source: bV.source
      }
    }
  },
  39848: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      e: () => fV,
      h: () => pV
    });
    const tV = [9];

    function pV(VV) {
      return tV.includes(VV)
    }

    function fV(VV) {
      return null !== VV && VV >= 3 && VV < tV[0]
    }
  },
  39877: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV,
      g: () => pV
    });
    const tV = "data-replay-ui-active",
      pV = [{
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
  39886: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      f: () => cV,
      i: () => ZV
    });
    var tV = PV(24),
      pV = PV(32),
      fV = PV(39877);

    function IV() {
      const VV = {};
      for (const {
          group: XV
        }
        of fV.g) VV[XV] = !0;
      return VV
    }
    let SV = IV();

    function gV() {
      pV.j.mZ("replayViewer|uiVisibilityChanged")
    }

    function jV() {
      return SV
    }

    function ZV(VV, XV) {
      SV[VV] !== XV && (SV = {
        ...SV,
        [VV]: XV
      }, "nametag" === VV && tV.b.set({
        areNametagsHidden: !XV
      }), gV())
    }

    function cV() {
      SV = IV(), tV.b.set({
        areNametagsHidden: !1
      }), gV()
    }
  },
  65835: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      HOLD_TIMEOUT_MS: () => jV,
      ReplayViewer: () => cV
    });
    var tV = PV(10712),
      pV = PV(39865),
      fV = PV(39848),
      IV = PV(39886),
      SV = PV(6229),
      gV = PV(53326);
    const jV = 1e4,
      ZV = new Set(["sL"]);
    class cV {
      constructor(VV) {
        var XV;
        this.deps = VV, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (XV = VV.now) && void 0 !== XV ? XV : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== SV.Bd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get Zg() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? tV.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(VV, XV) {
        var PV, fV, IV, gV;
        const {
          client: jV
        } = this.deps;
        if (!this.playback) {
          if (!jV.setPlayback(!0)) throw new Error(tV.e.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const ZV = this.epoch;
        let cV;
        try {
          cV = await jV.open(VV, (() => (0, pV.d)(VV, XV)))
        } finally {
          this.loadingOpens--
        }
        if (ZV !== this.epoch && "reloading" !== cV) throw new Error(tV.e.coreStopped.text);
        if ("opening" !== cV) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const VV = function(VV) {
            switch (VV) {
              case "reloading":
                return null;
              case "stopped":
              case SV.sd.ModuleTrap:
                return tV.e.coreStopped;
              case SV.sd.ModuleLoad:
                return tV.e.viewerLoadFailed;
              case SV.sd.TooLarge:
                return tV.e.cantOpen
            }
          }(cV);
          if (null === VV) return;
          throw new Error(VV.text)
        }
        return this.rejectSave(new Error(tV.e.saveClosed.text)), this.fileName = null !== (PV = null !== (fV = XV.fileName) && void 0 !== fV ? fV : null === (IV = XV.fileHandle) || void 0 === IV ? void 0 : IV.name) && void 0 !== PV ? PV : null, this.fileHandle = null !== (gV = XV.fileHandle) && void 0 !== gV ? gV : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((VV, XV) => {
          this.pendingOpen = {
            resolve: VV,
            reject: XV
          }
        }))
      }
      play() {
        this.holds.has("sL") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("sL")
      }
      seek(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = this.lastView;
        null !== PV && (XV || VV < PV.rc) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(VV, XV)
      }
      setSpeed(VV) {
        this.deps.client.setSpeed(VV)
      }
      setCameraMode(VV) {
        this.deps.client.setCameraMode(VV)
      }
      cycleCameraMode() {
        const VV = this.lastView;
        null !== VV && VV.state !== SV.Bd.None && this.setCameraMode(gV.d[(gV.d.indexOf(VV.cameraMode) + 1) % gV.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(VV) {
        this.edited(this.deps.client.setKeyframe(VV))
      }
      moveKeyframe(VV, XV) {
        this.edited(this.deps.client.moveKeyframe(VV, XV))
      }
      deleteKeyframes(VV, XV) {
        this.edited(this.deps.client.deleteKeyframes(VV, XV))
      }
      setMark(VV) {
        this.edited(this.deps.client.setMark(VV))
      }
      crop(VV, XV) {
        return !(XV <= VV) && (null !== this.pendingSave ? (this.deps.notify(tV.e.saveBusy), !1) : !!this.deps.client.crop(VV, XV) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(tV.e.saveBusy.text)) : new Promise(((VV, XV) => {
          const PV = {
            resolve: VV,
            reject: XV
          };
          this.pendingSave = PV, this.editsAtSave = this.edits, this.deps.client.save((0, gV.h)()).then((VV => {
            this.pendingSave === PV && this.saveStarted(VV)
          }), (VV => {
            this.pendingSave === PV && this.rejectSave(VV instanceof Error ? VV : new Error(String(VV)))
          }))
        }))
      }
      saveStarted(VV) {
        switch (VV) {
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
      markSaved(VV, XV) {
        var PV, tV;
        this.fileHandle = VV, this.fileName = null !== (PV = null !== (tV = null === VV || void 0 === VV ? void 0 : VV.name) && void 0 !== tV ? tV : XV) && void 0 !== PV ? PV : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(tV.e.coreStopped.text)), this.rejectSave(new Error(tV.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var VV, XV, PV;
        const tV = this.deps.client.view(),
          pV = tV !== this.lastView;
        this.lastView = tV, this.opening && null !== tV && tV.state !== SV.Bd.None && tV.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, IV.f)()), this.cropAsked ? (this.cropAsked = !1, null !== tV && tV.state === SV.Bd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== tV && tV.state !== SV.Bd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const fV = 0 === this.settleFrames && 0 === (null !== (VV = null === (XV = (PV = this.deps).meshPending) || void 0 === XV ? void 0 : XV.call(PV)) && void 0 !== VV ? VV : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && fV && this.release("opening"), this.holds.has("seek") && fV && this.release("seek"), this.holds.has("crop") && !this.cropRunning && fV && this.release("crop");
        const gV = this.now();
        for (const [IV, SV] of this.holds) !ZV.has(IV) && gV - SV >= jV && this.release(IV);
        this.saveRefused && !this.cropping && this.saveFailed(!1), pV && this.deps.onChange()
      }
      cropped() {
        (0, IV.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(VV) {
        switch (VV.reason) {
          case SV.sd.TooLarge:
            break;
          case SV.sd.Open:
          case SV.sd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const XV = (0, fV.e)(VV.version) ? tV.e.replayTooOld : tV.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(XV), this.settleOpen(new Error(XV.text));
            break
          }
          case SV.sd.Crop:
            if (VV.code === SV.pd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(tV.e.cropFailed);
            break;
          case SV.sd.ModuleTrap:
          case SV.sd.ModuleLoad:
          case SV.sd.Port:
            this.moduleEnded(VV.reason === SV.sd.ModuleTrap ? tV.e.coreStopped : tV.e.cantOpen);
            break;
          case SV.sd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${VV.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(VV) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(VV), this.settleOpen(new Error(VV.text))
      }
      saveDone(VV) {
        const XV = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === XV || void 0 === XV || XV.resolve(VV)
      }
      saveFailed(VV) {
        this.rejectSave(new Error(VV ? tV.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(VV) {
        VV && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(tV.e.cropBusy.text)) : this.deps.notify(tV.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(VV) {
        const XV = this.pendingOpen;
        this.pendingOpen = null, null === VV ? null === XV || void 0 === XV || XV.resolve() : null === XV || void 0 === XV || XV.reject(VV)
      }
      rejectSave(VV) {
        const XV = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === XV || void 0 === XV || XV.reject(VV)
      }
      hold(VV) {
        const XV = 0 === this.holds.size;
        this.holds.set(VV, this.now()), XV && this.deps.setHoldDraws(!0)
      }
      release(VV) {
        this.holds.delete(VV) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);