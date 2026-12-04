export const id = 80;
export const ids = [80];
export const modules = {
  39971: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF,
      f: () => kF
    });
    var KF = IF(741),
      sF = IF(49),
      AF = IF(10967);
    const uF = "replayFileKeptForReload",
      iF = "replayFileKeptForReloadAt",
      bF = "replayFileKeptForReloadTab",
      oF = 3e5,
      rF = 5e3;
    async function GF(FF, cF) {
      const IF = Date.now(),
        AF = {
          at: IF,
          bytes: FF,
          source: cF
        },
        oF = await Promise.race([(async () => await sF.e.setItem(iF, IF) && sF.e.setItem(uF, AF))(), (0, KF.G)(rF).then((() => !1))]);
      oF || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const GF = {
        at: IF,
        SG: oF
      };
      sF.i.setItem(bF, GF)
    }
    async function kF() {
      var FF;
      const cF = sF.i.getItem(bF);
      null !== cF && sF.i.removeItem(bF);
      const IF = Date.now(),
        KF = await sF.e.getItem(iF),
        rF = null !== cF && IF - cF.at <= oF,
        GF = null !== cF && KF === cF.at;
      let kF = null;
      if (null !== KF && (GF || ("number" !== typeof KF || IF - KF > oF)) && (kF = rF && GF && cF.SG ? await sF.e.getItem(uF) : null, await Promise.all([sF.e.removeItem(iF), sF.e.removeItem(uF)])), !rF) return null;
      if ((null === (FF = kF) || void 0 === FF ? void 0 : FF.at) !== cF.at) throw new Error(AF.b.replayNotKept.text);
      return {
        bytes: kF.bytes,
        source: kF.source
      }
    }
  },
  39956: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF,
      e: () => AF,
      f: () => sF
    });
    const KF = [9];

    function sF(FF) {
      return KF.includes(FF)
    }

    function AF(FF) {
      return null !== FF && FF >= 3 && FF < KF[0]
    }
  },
  39978: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      h: () => sF
    });
    const KF = "data-replay-ui-active",
      sF = [{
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
  39983: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF,
      i: () => GF,
      m: () => rF
    });
    var KF = IF(26),
      sF = IF(34),
      AF = IF(39978);

    function uF() {
      const FF = {};
      for (const {
          group: cF
        }
        of AF.h) FF[cF] = !0;
      return FF
    }
    let iF = uF();

    function bF() {
      sF.k.YG("replayViewer|uiVisibilityChanged")
    }

    function oF() {
      return iF
    }

    function rF(FF, cF) {
      iF[FF] !== cF && (iF = {
        ...iF,
        [FF]: cF
      }, "nametag" === FF && KF.c.set({
        areNametagsHidden: !cF
      }), bF())
    }

    function GF() {
      iF = uF(), KF.c.set({
        areNametagsHidden: !1
      }), bF()
    }
  },
  67005: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      HOLD_TIMEOUT_MS: () => oF,
      ReplayViewer: () => GF
    });
    var KF = IF(10967),
      sF = IF(39971),
      AF = IF(39956),
      uF = IF(39983),
      iF = IF(6506),
      bF = IF(53834);
    const oF = 1e4,
      rF = new Set(["xY"]);
    class GF {
      constructor(FF) {
        var cF;
        this.deps = FF, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (cF = FF.now) && void 0 !== cF ? cF : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== iF.ad.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get nu() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? KF.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(FF, cF) {
        var IF, AF, uF, bF;
        const {
          client: oF
        } = this.deps;
        if (!this.playback) {
          if (!oF.setPlayback(!0)) throw new Error(KF.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const rF = this.epoch;
        let GF;
        try {
          GF = await oF.open(FF, (() => (0, sF.e)(FF, cF)))
        } finally {
          this.loadingOpens--
        }
        if (rF !== this.epoch && "reloading" !== GF) throw new Error(KF.b.coreStopped.text);
        if ("opening" !== GF) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const FF = function(FF) {
            switch (FF) {
              case "reloading":
                return null;
              case "stopped":
              case iF.Oc.ModuleTrap:
                return KF.b.coreStopped;
              case iF.Oc.ModuleLoad:
                return KF.b.viewerLoadFailed;
              case iF.Oc.TooLarge:
                return KF.b.cantOpen
            }
          }(GF);
          if (null === FF) return;
          throw new Error(FF.text)
        }
        return this.rejectSave(new Error(KF.b.saveClosed.text)), this.fileName = null !== (IF = null !== (AF = cF.fileName) && void 0 !== AF ? AF : null === (uF = cF.fileHandle) || void 0 === uF ? void 0 : uF.name) && void 0 !== IF ? IF : null, this.fileHandle = null !== (bF = cF.fileHandle) && void 0 !== bF ? bF : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((FF, cF) => {
          this.pendingOpen = {
            resolve: FF,
            reject: cF
          }
        }))
      }
      play() {
        this.holds.has("xY") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("xY")
      }
      seek(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = this.lastView;
        null !== IF && (cF || FF < IF.mG) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(FF, cF)
      }
      setSpeed(FF) {
        this.deps.client.setSpeed(FF)
      }
      setCameraMode(FF) {
        this.deps.client.setCameraMode(FF)
      }
      cycleCameraMode() {
        const FF = this.lastView;
        null !== FF && FF.state !== iF.ad.None && this.setCameraMode(bF.d[(bF.d.indexOf(FF.cameraMode) + 1) % bF.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(FF) {
        this.edited(this.deps.client.setKeyframe(FF))
      }
      moveKeyframe(FF, cF) {
        this.edited(this.deps.client.moveKeyframe(FF, cF))
      }
      deleteKeyframes(FF, cF) {
        this.edited(this.deps.client.deleteKeyframes(FF, cF))
      }
      setMark(FF) {
        this.edited(this.deps.client.setMark(FF))
      }
      crop(FF, cF) {
        return !(cF <= FF) && (null !== this.pendingSave ? (this.deps.notify(KF.b.saveBusy), !1) : !!this.deps.client.crop(FF, cF) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(KF.b.saveBusy.text)) : new Promise(((FF, cF) => {
          const IF = {
            resolve: FF,
            reject: cF
          };
          this.pendingSave = IF, this.editsAtSave = this.edits, this.deps.client.save((0, bF.e)()).then((FF => {
            this.pendingSave === IF && this.saveStarted(FF)
          }), (FF => {
            this.pendingSave === IF && this.rejectSave(FF instanceof Error ? FF : new Error(String(FF)))
          }))
        }))
      }
      saveStarted(FF) {
        switch (FF) {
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
      markSaved(FF, cF) {
        var IF, KF;
        this.fileHandle = FF, this.fileName = null !== (IF = null !== (KF = null === FF || void 0 === FF ? void 0 : FF.name) && void 0 !== KF ? KF : cF) && void 0 !== IF ? IF : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(KF.b.coreStopped.text)), this.rejectSave(new Error(KF.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var FF, cF, IF;
        const KF = this.deps.client.view(),
          sF = KF !== this.lastView;
        this.lastView = KF, this.opening && null !== KF && KF.state !== iF.ad.None && KF.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, uF.i)()), this.cropAsked ? (this.cropAsked = !1, null !== KF && KF.state === iF.ad.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== KF && KF.state !== iF.ad.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const AF = 0 === this.settleFrames && 0 === (null !== (FF = null === (cF = (IF = this.deps).meshPending) || void 0 === cF ? void 0 : cF.call(IF)) && void 0 !== FF ? FF : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && AF && this.release("opening"), this.holds.has("seek") && AF && this.release("seek"), this.holds.has("crop") && !this.cropRunning && AF && this.release("crop");
        const bF = this.now();
        for (const [uF, iF] of this.holds) !rF.has(uF) && bF - iF >= oF && this.release(uF);
        this.saveRefused && !this.cropping && this.saveFailed(!1), sF && this.deps.onChange()
      }
      cropped() {
        (0, uF.i)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(FF) {
        switch (FF.reason) {
          case iF.Oc.TooLarge:
            break;
          case iF.Oc.Open:
          case iF.Oc.NothingStaged: {
            this.opening = !1, this.release("opening");
            const cF = (0, AF.e)(FF.version) ? KF.b.replayTooOld : KF.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(cF), this.settleOpen(new Error(cF.text));
            break
          }
          case iF.Oc.Crop:
            if (FF.code === iF.Kc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(KF.b.cropFailed);
            break;
          case iF.Oc.ModuleTrap:
          case iF.Oc.ModuleLoad:
          case iF.Oc.Port:
            this.moduleEnded(FF.reason === iF.Oc.ModuleTrap ? KF.b.coreStopped : KF.b.cantOpen);
            break;
          case iF.Oc.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${FF.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(FF) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(FF), this.settleOpen(new Error(FF.text))
      }
      saveDone(FF) {
        const cF = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === cF || void 0 === cF || cF.resolve(FF)
      }
      saveFailed(FF) {
        this.rejectSave(new Error(FF ? KF.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(FF) {
        FF && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(KF.b.cropBusy.text)) : this.deps.notify(KF.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(FF) {
        const cF = this.pendingOpen;
        this.pendingOpen = null, null === FF ? null === cF || void 0 === cF || cF.resolve() : null === cF || void 0 === cF || cF.reject(FF)
      }
      rejectSave(FF) {
        const cF = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === cF || void 0 === cF || cF.reject(FF)
      }
      hold(FF) {
        const cF = 0 === this.holds.size;
        this.holds.set(FF, this.now()), cF && this.deps.setHoldDraws(!0)
      }
      release(FF) {
        this.holds.delete(FF) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);