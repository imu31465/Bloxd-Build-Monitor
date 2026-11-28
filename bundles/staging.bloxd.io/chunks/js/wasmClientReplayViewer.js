export const id = 73;
export const ids = [73];
export const modules = {
  38475: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => hJ,
      f: () => SJ
    });
    var eJ = cJ(640),
      sJ = cJ(31),
      nJ = cJ(38426);
    const WJ = "replayFileKeptForReload",
      PJ = "replayFileKeptForReloadAt",
      xJ = "replayFileKeptForReloadTab",
      FJ = 3e5,
      iJ = 5e3;
    async function hJ(JJ, ZJ) {
      const cJ = Date.now(),
        nJ = {
          at: cJ,
          bytes: JJ,
          source: ZJ
        },
        FJ = await Promise.race([(async () => await sJ.h.setItem(PJ, cJ) && sJ.h.setItem(WJ, nJ))(), (0, eJ.M)(iJ).then((() => !1))]);
      FJ || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const hJ = {
        at: cJ,
        Ih: FJ
      };
      sJ.m.setItem(xJ, hJ)
    }
    async function SJ() {
      var JJ;
      const ZJ = sJ.m.getItem(xJ);
      null !== ZJ && sJ.m.removeItem(xJ);
      const cJ = Date.now(),
        eJ = await sJ.h.getItem(PJ),
        iJ = null !== ZJ && cJ - ZJ.at <= FJ,
        hJ = null !== ZJ && eJ === ZJ.at;
      let SJ = null;
      if (null !== eJ && (hJ || ("number" !== typeof eJ || cJ - eJ > FJ)) && (SJ = iJ && hJ && ZJ.Ih ? await sJ.h.getItem(WJ) : null, await Promise.all([sJ.h.removeItem(PJ), sJ.h.removeItem(WJ)])), !iJ) return null;
      if ((null === (JJ = SJ) || void 0 === JJ ? void 0 : JJ.at) !== ZJ.at) throw new Error(nJ.b.replayNotKept.text);
      return {
        bytes: SJ.bytes,
        source: SJ.source
      }
    }
  },
  38467: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      g: () => nJ,
      i: () => sJ
    });
    const eJ = [9];

    function sJ(JJ) {
      return eJ.includes(JJ)
    }

    function nJ(JJ) {
      return null !== JJ && JJ >= 3 && JJ < eJ[0]
    }
  },
  38488: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ,
      f: () => sJ
    });
    const eJ = "data-replay-ui-active",
      sJ = [{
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
  38490: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => FJ,
      f: () => hJ,
      i: () => iJ
    });
    var eJ = cJ(16),
      sJ = cJ(18),
      nJ = cJ(38488);

    function WJ() {
      const JJ = {};
      for (const {
          group: ZJ
        }
        of nJ.f) JJ[ZJ] = !0;
      return JJ
    }
    let PJ = WJ();

    function xJ() {
      sJ.j.ph("replayViewer|uiVisibilityChanged")
    }

    function FJ() {
      return PJ
    }

    function iJ(JJ, ZJ) {
      PJ[JJ] !== ZJ && (PJ = {
        ...PJ,
        [JJ]: ZJ
      }, "nametag" === JJ && eJ.d.set({
        areNametagsHidden: !ZJ
      }), xJ())
    }

    function hJ() {
      PJ = WJ(), eJ.d.set({
        areNametagsHidden: !1
      }), xJ()
    }
  },
  64869: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      HOLD_TIMEOUT_MS: () => FJ,
      ReplayViewer: () => hJ
    });
    var eJ = cJ(38426),
      sJ = cJ(38475),
      nJ = cJ(38467),
      WJ = cJ(38490),
      PJ = cJ(5680),
      xJ = cJ(55216);
    const FJ = 1e4,
      iJ = new Set(["QC"]);
    class hJ {
      constructor(JJ) {
        var ZJ;
        this.deps = JJ, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (ZJ = JJ.now) && void 0 !== ZJ ? ZJ : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== PJ.wd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get xx() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? eJ.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(JJ, ZJ) {
        var cJ, nJ, WJ, xJ;
        const {
          client: FJ
        } = this.deps;
        if (!this.playback) {
          if (!FJ.setPlayback(!0)) throw new Error(eJ.b.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const iJ = this.epoch;
        let hJ;
        try {
          hJ = await FJ.open(JJ, (() => (0, sJ.b)(JJ, ZJ)))
        } finally {
          this.loadingOpens--
        }
        if (iJ !== this.epoch && "reloading" !== hJ) throw new Error(eJ.b.coreStopped.text);
        if ("opening" !== hJ) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const JJ = function(JJ) {
            switch (JJ) {
              case "reloading":
                return null;
              case "stopped":
              case PJ.gd.ModuleTrap:
                return eJ.b.coreStopped;
              case PJ.gd.ModuleLoad:
                return eJ.b.viewerLoadFailed;
              case PJ.gd.TooLarge:
                return eJ.b.cantOpen
            }
          }(hJ);
          if (null === JJ) return;
          throw new Error(JJ.text)
        }
        return this.rejectSave(new Error(eJ.b.saveClosed.text)), this.fileName = null !== (cJ = null !== (nJ = ZJ.fileName) && void 0 !== nJ ? nJ : null === (WJ = ZJ.fileHandle) || void 0 === WJ ? void 0 : WJ.name) && void 0 !== cJ ? cJ : null, this.fileHandle = null !== (xJ = ZJ.fileHandle) && void 0 !== xJ ? xJ : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((JJ, ZJ) => {
          this.pendingOpen = {
            resolve: JJ,
            reject: ZJ
          }
        }))
      }
      play() {
        this.holds.has("QC") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("QC")
      }
      seek(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = this.lastView;
        null !== cJ && (ZJ || JJ < cJ.rh) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(JJ, ZJ)
      }
      setSpeed(JJ) {
        this.deps.client.setSpeed(JJ)
      }
      setCameraMode(JJ) {
        this.deps.client.setCameraMode(JJ)
      }
      cycleCameraMode() {
        const JJ = this.lastView;
        null !== JJ && JJ.state !== PJ.wd.None && this.setCameraMode(xJ.c[(xJ.c.indexOf(JJ.cameraMode) + 1) % xJ.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(JJ) {
        this.edited(this.deps.client.setKeyframe(JJ))
      }
      moveKeyframe(JJ, ZJ) {
        this.edited(this.deps.client.moveKeyframe(JJ, ZJ))
      }
      deleteKeyframes(JJ, ZJ) {
        this.edited(this.deps.client.deleteKeyframes(JJ, ZJ))
      }
      setMark(JJ) {
        this.edited(this.deps.client.setMark(JJ))
      }
      crop(JJ, ZJ) {
        return !(ZJ <= JJ) && (null !== this.pendingSave ? (this.deps.notify(eJ.b.saveBusy), !1) : !!this.deps.client.crop(JJ, ZJ) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(eJ.b.saveBusy.text)) : new Promise(((JJ, ZJ) => {
          const cJ = {
            resolve: JJ,
            reject: ZJ
          };
          this.pendingSave = cJ, this.editsAtSave = this.edits, this.deps.client.save((0, xJ.f)()).then((JJ => {
            this.pendingSave === cJ && this.saveStarted(JJ)
          }), (JJ => {
            this.pendingSave === cJ && this.rejectSave(JJ instanceof Error ? JJ : new Error(String(JJ)))
          }))
        }))
      }
      saveStarted(JJ) {
        switch (JJ) {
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
      markSaved(JJ, ZJ) {
        var cJ, eJ;
        this.fileHandle = JJ, this.fileName = null !== (cJ = null !== (eJ = null === JJ || void 0 === JJ ? void 0 : JJ.name) && void 0 !== eJ ? eJ : ZJ) && void 0 !== cJ ? cJ : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(eJ.b.coreStopped.text)), this.rejectSave(new Error(eJ.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var JJ, ZJ, cJ;
        const eJ = this.deps.client.view(),
          sJ = eJ !== this.lastView;
        this.lastView = eJ, this.opening && null !== eJ && eJ.state !== PJ.wd.None && eJ.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, WJ.f)()), this.cropAsked ? (this.cropAsked = !1, null !== eJ && eJ.state === PJ.wd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== eJ && eJ.state !== PJ.wd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const nJ = 0 === this.settleFrames && 0 === (null !== (JJ = null === (ZJ = (cJ = this.deps).meshPending) || void 0 === ZJ ? void 0 : ZJ.call(cJ)) && void 0 !== JJ ? JJ : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && nJ && this.release("opening"), this.holds.has("seek") && nJ && this.release("seek"), this.holds.has("crop") && !this.cropRunning && nJ && this.release("crop");
        const xJ = this.now();
        for (const [WJ, PJ] of this.holds) !iJ.has(WJ) && xJ - PJ >= FJ && this.release(WJ);
        this.saveRefused && !this.cropping && this.saveFailed(!1), sJ && this.deps.onChange()
      }
      cropped() {
        (0, WJ.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(JJ) {
        switch (JJ.reason) {
          case PJ.gd.TooLarge:
            break;
          case PJ.gd.Open:
          case PJ.gd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const ZJ = (0, nJ.g)(JJ.version) ? eJ.b.replayTooOld : eJ.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(ZJ), this.settleOpen(new Error(ZJ.text));
            break
          }
          case PJ.gd.Crop:
            if (JJ.code === PJ.cd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(eJ.b.cropFailed);
            break;
          case PJ.gd.ModuleTrap:
          case PJ.gd.ModuleLoad:
          case PJ.gd.Port:
            this.moduleEnded(JJ.reason === PJ.gd.ModuleTrap ? eJ.b.coreStopped : eJ.b.cantOpen);
            break;
          case PJ.gd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${JJ.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(JJ) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(JJ), this.settleOpen(new Error(JJ.text))
      }
      saveDone(JJ) {
        const ZJ = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ZJ || void 0 === ZJ || ZJ.resolve(JJ)
      }
      saveFailed(JJ) {
        this.rejectSave(new Error(JJ ? eJ.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(JJ) {
        JJ && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(eJ.b.cropBusy.text)) : this.deps.notify(eJ.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(JJ) {
        const ZJ = this.pendingOpen;
        this.pendingOpen = null, null === JJ ? null === ZJ || void 0 === ZJ || ZJ.resolve() : null === ZJ || void 0 === ZJ || ZJ.reject(JJ)
      }
      rejectSave(JJ) {
        const ZJ = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ZJ || void 0 === ZJ || ZJ.reject(JJ)
      }
      hold(JJ) {
        const ZJ = 0 === this.holds.size;
        this.holds.set(JJ, this.now()), ZJ && this.deps.setHoldDraws(!0)
      }
      release(JJ) {
        this.holds.delete(JJ) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);