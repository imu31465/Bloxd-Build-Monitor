export const id = 77;
export const ids = [77];
export const modules = {
  39318: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => qF,
      f: () => gF
    });
    var HF = pF(654),
      oF = pF(29),
      vF = pF(10486);
    const WF = "replayFileKeptForReload",
      tF = "replayFileKeptForReloadAt",
      KF = "replayFileKeptForReloadTab",
      zF = 3e5,
      CF = 5e3;
    async function qF(FF, jF) {
      const pF = Date.now(),
        vF = {
          at: pF,
          bytes: FF,
          source: jF
        },
        zF = await Promise.race([(async () => await oF.f.setItem(tF, pF) && oF.f.setItem(WF, vF))(), (0, HF.Z)(CF).then((() => !1))]);
      zF || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const qF = {
        at: pF,
        Wq: zF
      };
      oF.l.setItem(KF, qF)
    }
    async function gF() {
      var FF;
      const jF = oF.l.getItem(KF);
      null !== jF && oF.l.removeItem(KF);
      const pF = Date.now(),
        HF = await oF.f.getItem(tF),
        CF = null !== jF && pF - jF.at <= zF,
        qF = null !== jF && HF === jF.at;
      let gF = null;
      if (null !== HF && (qF || ("number" !== typeof HF || pF - HF > zF)) && (gF = CF && qF && jF.Wq ? await oF.f.getItem(WF) : null, await Promise.all([oF.f.removeItem(tF), oF.f.removeItem(WF)])), !CF) return null;
      if ((null === (FF = gF) || void 0 === FF ? void 0 : FF.at) !== jF.at) throw new Error(vF.c.replayNotKept.text);
      return {
        bytes: gF.bytes,
        source: gF.source
      }
    }
  },
  39302: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF,
      f: () => vF,
      j: () => oF
    });
    const HF = [9];

    function oF(FF) {
      return HF.includes(FF)
    }

    function vF(FF) {
      return null !== FF && FF >= 3 && FF < HF[0]
    }
  },
  39326: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      g: () => oF
    });
    const HF = "data-replay-ui-active",
      oF = [{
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
  39334: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => zF,
      e: () => qF,
      i: () => CF
    });
    var HF = pF(20),
      oF = pF(23),
      vF = pF(39326);

    function WF() {
      const FF = {};
      for (const {
          group: jF
        }
        of vF.g) FF[jF] = !0;
      return FF
    }
    let tF = WF();

    function KF() {
      oF.l.Hq("replayViewer|uiVisibilityChanged")
    }

    function zF() {
      return tF
    }

    function CF(FF, jF) {
      tF[FF] !== jF && (tF = {
        ...tF,
        [FF]: jF
      }, "nametag" === FF && HF.e.set({
        areNametagsHidden: !jF
      }), KF())
    }

    function qF() {
      tF = WF(), HF.e.set({
        areNametagsHidden: !1
      }), KF()
    }
  },
  65672: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      HOLD_TIMEOUT_MS: () => zF,
      ReplayViewer: () => qF
    });
    var HF = pF(10486),
      oF = pF(39318),
      vF = pF(39302),
      WF = pF(39334),
      tF = pF(6064),
      KF = pF(53015);
    const zF = 1e4,
      CF = new Set(["Yl"]);
    class qF {
      constructor(FF) {
        var jF;
        this.deps = FF, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (jF = FF.now) && void 0 !== jF ? jF : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== tF.qd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get dz() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? HF.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(FF, jF) {
        var pF, vF, WF, KF;
        const {
          client: zF
        } = this.deps;
        if (!this.playback) {
          if (!zF.setPlayback(!0)) throw new Error(HF.c.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const CF = this.epoch;
        let qF;
        try {
          qF = await zF.open(FF, (() => (0, oF.c)(FF, jF)))
        } finally {
          this.loadingOpens--
        }
        if (CF !== this.epoch && "reloading" !== qF) throw new Error(HF.c.coreStopped.text);
        if ("opening" !== qF) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const FF = function(FF) {
            switch (FF) {
              case "reloading":
                return null;
              case "stopped":
              case tF.ed.ModuleTrap:
                return HF.c.coreStopped;
              case tF.ed.ModuleLoad:
                return HF.c.viewerLoadFailed;
              case tF.ed.TooLarge:
                return HF.c.cantOpen
            }
          }(qF);
          if (null === FF) return;
          throw new Error(FF.text)
        }
        return this.rejectSave(new Error(HF.c.saveClosed.text)), this.fileName = null !== (pF = null !== (vF = jF.fileName) && void 0 !== vF ? vF : null === (WF = jF.fileHandle) || void 0 === WF ? void 0 : WF.name) && void 0 !== pF ? pF : null, this.fileHandle = null !== (KF = jF.fileHandle) && void 0 !== KF ? KF : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((FF, jF) => {
          this.pendingOpen = {
            resolve: FF,
            reject: jF
          }
        }))
      }
      play() {
        this.holds.has("Yl") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Yl")
      }
      seek(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = this.lastView;
        null !== pF && (jF || FF < pF.Mq) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(FF, jF)
      }
      setSpeed(FF) {
        this.deps.client.setSpeed(FF)
      }
      setCameraMode(FF) {
        this.deps.client.setCameraMode(FF)
      }
      cycleCameraMode() {
        const FF = this.lastView;
        null !== FF && FF.state !== tF.qd.None && this.setCameraMode(KF.b[(KF.b.indexOf(FF.cameraMode) + 1) % KF.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(FF) {
        this.edited(this.deps.client.setKeyframe(FF))
      }
      moveKeyframe(FF, jF) {
        this.edited(this.deps.client.moveKeyframe(FF, jF))
      }
      deleteKeyframes(FF, jF) {
        this.edited(this.deps.client.deleteKeyframes(FF, jF))
      }
      setMark(FF) {
        this.edited(this.deps.client.setMark(FF))
      }
      crop(FF, jF) {
        return !(jF <= FF) && (null !== this.pendingSave ? (this.deps.notify(HF.c.saveBusy), !1) : !!this.deps.client.crop(FF, jF) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(HF.c.saveBusy.text)) : new Promise(((FF, jF) => {
          const pF = {
            resolve: FF,
            reject: jF
          };
          this.pendingSave = pF, this.editsAtSave = this.edits, this.deps.client.save((0, KF.f)()).then((FF => {
            this.pendingSave === pF && this.saveStarted(FF)
          }), (FF => {
            this.pendingSave === pF && this.rejectSave(FF instanceof Error ? FF : new Error(String(FF)))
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
      markSaved(FF, jF) {
        var pF, HF;
        this.fileHandle = FF, this.fileName = null !== (pF = null !== (HF = null === FF || void 0 === FF ? void 0 : FF.name) && void 0 !== HF ? HF : jF) && void 0 !== pF ? pF : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(HF.c.coreStopped.text)), this.rejectSave(new Error(HF.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var FF, jF, pF;
        const HF = this.deps.client.view(),
          oF = HF !== this.lastView;
        this.lastView = HF, this.opening && null !== HF && HF.state !== tF.qd.None && HF.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, WF.e)()), this.cropAsked ? (this.cropAsked = !1, null !== HF && HF.state === tF.qd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== HF && HF.state !== tF.qd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const vF = 0 === this.settleFrames && 0 === (null !== (FF = null === (jF = (pF = this.deps).meshPending) || void 0 === jF ? void 0 : jF.call(pF)) && void 0 !== FF ? FF : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && vF && this.release("opening"), this.holds.has("seek") && vF && this.release("seek"), this.holds.has("crop") && !this.cropRunning && vF && this.release("crop");
        const KF = this.now();
        for (const [WF, tF] of this.holds) !CF.has(WF) && KF - tF >= zF && this.release(WF);
        this.saveRefused && !this.cropping && this.saveFailed(!1), oF && this.deps.onChange()
      }
      cropped() {
        (0, WF.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(FF) {
        switch (FF.reason) {
          case tF.ed.TooLarge:
            break;
          case tF.ed.Open:
          case tF.ed.NothingStaged: {
            this.opening = !1, this.release("opening");
            const jF = (0, vF.f)(FF.version) ? HF.c.replayTooOld : HF.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(jF), this.settleOpen(new Error(jF.text));
            break
          }
          case tF.ed.Crop:
            if (FF.code === tF.bd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(HF.c.cropFailed);
            break;
          case tF.ed.ModuleTrap:
          case tF.ed.ModuleLoad:
          case tF.ed.Port:
            this.moduleEnded(FF.reason === tF.ed.ModuleTrap ? HF.c.coreStopped : HF.c.cantOpen);
            break;
          case tF.ed.NotLive:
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
        const jF = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === jF || void 0 === jF || jF.resolve(FF)
      }
      saveFailed(FF) {
        this.rejectSave(new Error(FF ? HF.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(FF) {
        FF && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(HF.c.cropBusy.text)) : this.deps.notify(HF.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(FF) {
        const jF = this.pendingOpen;
        this.pendingOpen = null, null === FF ? null === jF || void 0 === jF || jF.resolve() : null === jF || void 0 === jF || jF.reject(FF)
      }
      rejectSave(FF) {
        const jF = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === jF || void 0 === jF || jF.reject(FF)
      }
      hold(FF) {
        const jF = 0 === this.holds.size;
        this.holds.set(FF, this.now()), jF && this.deps.setHoldDraws(!0)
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