export const id = 73;
export const ids = [73];
export const modules = {
  38447: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => dX,
      g: () => hX
    });
    var fX = CX(685),
      aX = CX(34),
      nX = CX(38409);
    const AX = "replayFileKeptForReload",
      oX = "replayFileKeptForReloadAt",
      iX = "replayFileKeptForReloadTab",
      LX = 3e5,
      cX = 5e3;
    async function dX(XX, RX) {
      const CX = Date.now(),
        nX = {
          at: CX,
          bytes: XX,
          source: RX
        },
        LX = await Promise.race([(async () => await aX.g.setItem(oX, CX) && aX.g.setItem(AX, nX))(), (0, fX.L)(cX).then((() => !1))]);
      LX || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const dX = {
        at: CX,
        Td: LX
      };
      aX.m.setItem(iX, dX)
    }
    async function hX() {
      var XX;
      const RX = aX.m.getItem(iX);
      null !== RX && aX.m.removeItem(iX);
      const CX = Date.now(),
        fX = await aX.g.getItem(oX),
        cX = null !== RX && CX - RX.at <= LX,
        dX = null !== RX && fX === RX.at;
      let hX = null;
      if (null !== fX && (dX || ("number" !== typeof fX || CX - fX > LX)) && (hX = cX && dX && RX.Td ? await aX.g.getItem(AX) : null, await Promise.all([aX.g.removeItem(oX), aX.g.removeItem(AX)])), !cX) return null;
      if ((null === (XX = hX) || void 0 === XX ? void 0 : XX.at) !== RX.at) throw new Error(nX.b.replayNotKept.text);
      return {
        bytes: hX.bytes,
        source: hX.source
      }
    }
  },
  38441: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX,
      e: () => nX,
      i: () => aX
    });
    const fX = [9];

    function aX(XX) {
      return fX.includes(XX)
    }

    function nX(XX) {
      return null !== XX && XX >= 3 && XX < fX[0]
    }
  },
  38462: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX,
      d: () => aX
    });
    const fX = "data-replay-ui-active",
      aX = [{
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
  38466: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => LX,
      f: () => dX,
      h: () => cX
    });
    var fX = CX(23),
      aX = CX(27),
      nX = CX(38462);

    function AX() {
      const XX = {};
      for (const {
          group: RX
        }
        of nX.d) XX[RX] = !0;
      return XX
    }
    let oX = AX();

    function iX() {
      aX.j.ed("replayViewer|uiVisibilityChanged")
    }

    function LX() {
      return oX
    }

    function cX(XX, RX) {
      oX[XX] !== RX && (oX = {
        ...oX,
        [XX]: RX
      }, "nametag" === XX && fX.d.set({
        areNametagsHidden: !RX
      }), iX())
    }

    function dX() {
      oX = AX(), fX.d.set({
        areNametagsHidden: !1
      }), iX()
    }
  },
  64754: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      HOLD_TIMEOUT_MS: () => LX,
      ReplayViewer: () => dX
    });
    var fX = CX(38409),
      aX = CX(38447),
      nX = CX(38441),
      AX = CX(38466),
      oX = CX(5536),
      iX = CX(54978);
    const LX = 1e4,
      cX = new Set(["VG"]);
    class dX {
      constructor(XX) {
        var RX;
        this.deps = XX, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (RX = XX.now) && void 0 !== RX ? RX : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== oX.od.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get ii() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? fX.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(XX, RX) {
        var CX, nX, AX, iX;
        const {
          client: LX
        } = this.deps;
        if (!this.playback) {
          if (!LX.setPlayback(!0)) throw new Error(fX.b.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const cX = this.epoch;
        let dX;
        try {
          dX = await LX.open(XX, (() => (0, aX.d)(XX, RX)))
        } finally {
          this.loadingOpens--
        }
        if (cX !== this.epoch && "reloading" !== dX) throw new Error(fX.b.coreStopped.text);
        if ("opening" !== dX) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const XX = function(XX) {
            switch (XX) {
              case "reloading":
                return null;
              case "stopped":
              case oX.cd.ModuleTrap:
                return fX.b.coreStopped;
              case oX.cd.ModuleLoad:
                return fX.b.viewerLoadFailed;
              case oX.cd.TooLarge:
                return fX.b.cantOpen
            }
          }(dX);
          if (null === XX) return;
          throw new Error(XX.text)
        }
        return this.rejectSave(new Error(fX.b.saveClosed.text)), this.fileName = null !== (CX = null !== (nX = RX.fileName) && void 0 !== nX ? nX : null === (AX = RX.fileHandle) || void 0 === AX ? void 0 : AX.name) && void 0 !== CX ? CX : null, this.fileHandle = null !== (iX = RX.fileHandle) && void 0 !== iX ? iX : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((XX, RX) => {
          this.pendingOpen = {
            resolve: XX,
            reject: RX
          }
        }))
      }
      play() {
        this.holds.has("VG") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("VG")
      }
      seek(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = this.lastView;
        null !== CX && (RX || XX < CX.Id) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(XX, RX)
      }
      setSpeed(XX) {
        this.deps.client.setSpeed(XX)
      }
      setCameraMode(XX) {
        this.deps.client.setCameraMode(XX)
      }
      cycleCameraMode() {
        const XX = this.lastView;
        null !== XX && XX.state !== oX.od.None && this.setCameraMode(iX.c[(iX.c.indexOf(XX.cameraMode) + 1) % iX.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(XX) {
        this.edited(this.deps.client.setKeyframe(XX))
      }
      moveKeyframe(XX, RX) {
        this.edited(this.deps.client.moveKeyframe(XX, RX))
      }
      deleteKeyframes(XX, RX) {
        this.edited(this.deps.client.deleteKeyframes(XX, RX))
      }
      setMark(XX) {
        this.edited(this.deps.client.setMark(XX))
      }
      crop(XX, RX) {
        return !(RX <= XX) && (null !== this.pendingSave ? (this.deps.notify(fX.b.saveBusy), !1) : !!this.deps.client.crop(XX, RX) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(fX.b.saveBusy.text)) : new Promise(((XX, RX) => {
          const CX = {
            resolve: XX,
            reject: RX
          };
          this.pendingSave = CX, this.editsAtSave = this.edits, this.deps.client.save((0, iX.f)()).then((XX => {
            this.pendingSave === CX && this.saveStarted(XX)
          }), (XX => {
            this.pendingSave === CX && this.rejectSave(XX instanceof Error ? XX : new Error(String(XX)))
          }))
        }))
      }
      saveStarted(XX) {
        switch (XX) {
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
      markSaved(XX, RX) {
        var CX, fX;
        this.fileHandle = XX, this.fileName = null !== (CX = null !== (fX = null === XX || void 0 === XX ? void 0 : XX.name) && void 0 !== fX ? fX : RX) && void 0 !== CX ? CX : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(fX.b.coreStopped.text)), this.rejectSave(new Error(fX.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var XX, RX, CX;
        const fX = this.deps.client.view(),
          aX = fX !== this.lastView;
        this.lastView = fX, this.opening && null !== fX && fX.state !== oX.od.None && fX.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, AX.f)()), this.cropAsked ? (this.cropAsked = !1, null !== fX && fX.state === oX.od.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== fX && fX.state !== oX.od.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const nX = 0 === this.settleFrames && 0 === (null !== (XX = null === (RX = (CX = this.deps).meshPending) || void 0 === RX ? void 0 : RX.call(CX)) && void 0 !== XX ? XX : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && nX && this.release("opening"), this.holds.has("seek") && nX && this.release("seek"), this.holds.has("crop") && !this.cropRunning && nX && this.release("crop");
        const iX = this.now();
        for (const [AX, oX] of this.holds) !cX.has(AX) && iX - oX >= LX && this.release(AX);
        this.saveRefused && !this.cropping && this.saveFailed(!1), aX && this.deps.onChange()
      }
      cropped() {
        (0, AX.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(XX) {
        switch (XX.reason) {
          case oX.cd.TooLarge:
            break;
          case oX.cd.Open:
          case oX.cd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const RX = (0, nX.e)(XX.version) ? fX.b.replayTooOld : fX.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(RX), this.settleOpen(new Error(RX.text));
            break
          }
          case oX.cd.Crop:
            if (XX.code === oX.bd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(fX.b.cropFailed);
            break;
          case oX.cd.ModuleTrap:
          case oX.cd.ModuleLoad:
          case oX.cd.Port:
            this.moduleEnded(XX.reason === oX.cd.ModuleTrap ? fX.b.coreStopped : fX.b.cantOpen);
            break;
          case oX.cd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${XX.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(XX) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(XX), this.settleOpen(new Error(XX.text))
      }
      saveDone(XX) {
        const RX = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === RX || void 0 === RX || RX.resolve(XX)
      }
      saveFailed(XX) {
        this.rejectSave(new Error(XX ? fX.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(XX) {
        XX && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(fX.b.cropBusy.text)) : this.deps.notify(fX.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(XX) {
        const RX = this.pendingOpen;
        this.pendingOpen = null, null === XX ? null === RX || void 0 === RX || RX.resolve() : null === RX || void 0 === RX || RX.reject(XX)
      }
      rejectSave(XX) {
        const RX = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === RX || void 0 === RX || RX.reject(XX)
      }
      hold(XX) {
        const RX = 0 === this.holds.size;
        this.holds.set(XX, this.now()), RX && this.deps.setHoldDraws(!0)
      }
      release(XX) {
        this.holds.delete(XX) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);