export const id = 74;
export const ids = [74];
export const modules = {
  39039: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => cC,
      f: () => hC
    });
    var oC = lC(702),
      aC = lC(46),
      PC = lC(10340);
    const AC = "replayFileKeptForReload",
      KC = "replayFileKeptForReloadAt",
      LC = "replayFileKeptForReloadTab",
      vC = 3e5,
      bC = 5e3;
    async function cC(CC, DC) {
      const lC = Date.now(),
        PC = {
          at: lC,
          bytes: CC,
          source: DC
        },
        vC = await Promise.race([(async () => await aC.h.setItem(KC, lC) && aC.h.setItem(AC, PC))(), (0, oC.Y)(bC).then((() => !1))]);
      vC || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const cC = {
        at: lC,
        pb: vC
      };
      aC.m.setItem(LC, cC)
    }
    async function hC() {
      var CC;
      const DC = aC.m.getItem(LC);
      null !== DC && aC.m.removeItem(LC);
      const lC = Date.now(),
        oC = await aC.h.getItem(KC),
        bC = null !== DC && lC - DC.at <= vC,
        cC = null !== DC && oC === DC.at;
      let hC = null;
      if (null !== oC && (cC || ("number" !== typeof oC || lC - oC > vC)) && (hC = bC && cC && DC.pb ? await aC.h.getItem(AC) : null, await Promise.all([aC.h.removeItem(KC), aC.h.removeItem(AC)])), !bC) return null;
      if ((null === (CC = hC) || void 0 === CC ? void 0 : CC.at) !== DC.at) throw new Error(PC.d.replayNotKept.text);
      return {
        bytes: hC.bytes,
        source: hC.source
      }
    }
  },
  39024: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      f: () => PC,
      i: () => aC
    });
    const oC = [9];

    function aC(CC) {
      return oC.includes(CC)
    }

    function PC(CC) {
      return null !== CC && CC >= 3 && CC < oC[0]
    }
  },
  39052: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      f: () => aC
    });
    const oC = "data-replay-ui-active",
      aC = [{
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
  39061: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => vC,
      g: () => cC,
      i: () => bC
    });
    var oC = lC(22),
      aC = lC(29),
      PC = lC(39052);

    function AC() {
      const CC = {};
      for (const {
          group: DC
        }
        of PC.f) CC[DC] = !0;
      return CC
    }
    let KC = AC();

    function LC() {
      aC.h.zb("replayViewer|uiVisibilityChanged")
    }

    function vC() {
      return KC
    }

    function bC(CC, DC) {
      KC[CC] !== DC && (KC = {
        ...KC,
        [CC]: DC
      }, "nametag" === CC && oC.e.set({
        areNametagsHidden: !DC
      }), LC())
    }

    function cC() {
      KC = AC(), oC.e.set({
        areNametagsHidden: !1
      }), LC()
    }
  },
  65012: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      HOLD_TIMEOUT_MS: () => vC,
      ReplayViewer: () => cC
    });
    var oC = lC(10340),
      aC = lC(39039),
      PC = lC(39024),
      AC = lC(39061),
      KC = lC(5928),
      LC = lC(52453);
    const vC = 1e4,
      bC = new Set(["yQ"]);
    class cC {
      constructor(CC) {
        var DC;
        this.deps = CC, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (DC = CC.now) && void 0 !== DC ? DC : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== KC.od.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get eK() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? oC.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(CC, DC) {
        var lC, PC, AC, LC;
        const {
          client: vC
        } = this.deps;
        if (!this.playback) {
          if (!vC.setPlayback(!0)) throw new Error(oC.d.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const bC = this.epoch;
        let cC;
        try {
          cC = await vC.open(CC, (() => (0, aC.b)(CC, DC)))
        } finally {
          this.loadingOpens--
        }
        if (bC !== this.epoch && "reloading" !== cC) throw new Error(oC.d.coreStopped.text);
        if ("opening" !== cC) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const CC = function(CC) {
            switch (CC) {
              case "reloading":
                return null;
              case "stopped":
              case KC.cd.ModuleTrap:
                return oC.d.coreStopped;
              case KC.cd.ModuleLoad:
                return oC.d.viewerLoadFailed;
              case KC.cd.TooLarge:
                return oC.d.cantOpen
            }
          }(cC);
          if (null === CC) return;
          throw new Error(CC.text)
        }
        return this.rejectSave(new Error(oC.d.saveClosed.text)), this.fileName = null !== (lC = null !== (PC = DC.fileName) && void 0 !== PC ? PC : null === (AC = DC.fileHandle) || void 0 === AC ? void 0 : AC.name) && void 0 !== lC ? lC : null, this.fileHandle = null !== (LC = DC.fileHandle) && void 0 !== LC ? LC : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((CC, DC) => {
          this.pendingOpen = {
            resolve: CC,
            reject: DC
          }
        }))
      }
      play() {
        this.holds.has("yQ") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("yQ")
      }
      seek(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = this.lastView;
        null !== lC && (DC || CC < lC.jc) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(CC, DC)
      }
      setSpeed(CC) {
        this.deps.client.setSpeed(CC)
      }
      setCameraMode(CC) {
        this.deps.client.setCameraMode(CC)
      }
      cycleCameraMode() {
        const CC = this.lastView;
        null !== CC && CC.state !== KC.od.None && this.setCameraMode(LC.b[(LC.b.indexOf(CC.cameraMode) + 1) % LC.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(CC) {
        this.edited(this.deps.client.setKeyframe(CC))
      }
      moveKeyframe(CC, DC) {
        this.edited(this.deps.client.moveKeyframe(CC, DC))
      }
      deleteKeyframes(CC, DC) {
        this.edited(this.deps.client.deleteKeyframes(CC, DC))
      }
      setMark(CC) {
        this.edited(this.deps.client.setMark(CC))
      }
      crop(CC, DC) {
        return !(DC <= CC) && (null !== this.pendingSave ? (this.deps.notify(oC.d.saveBusy), !1) : !!this.deps.client.crop(CC, DC) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(oC.d.saveBusy.text)) : new Promise(((CC, DC) => {
          const lC = {
            resolve: CC,
            reject: DC
          };
          this.pendingSave = lC, this.editsAtSave = this.edits, this.deps.client.save((0, LC.e)()).then((CC => {
            this.pendingSave === lC && this.saveStarted(CC)
          }), (CC => {
            this.pendingSave === lC && this.rejectSave(CC instanceof Error ? CC : new Error(String(CC)))
          }))
        }))
      }
      saveStarted(CC) {
        switch (CC) {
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
      markSaved(CC, DC) {
        var lC, oC;
        this.fileHandle = CC, this.fileName = null !== (lC = null !== (oC = null === CC || void 0 === CC ? void 0 : CC.name) && void 0 !== oC ? oC : DC) && void 0 !== lC ? lC : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(oC.d.coreStopped.text)), this.rejectSave(new Error(oC.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var CC, DC, lC;
        const oC = this.deps.client.view(),
          aC = oC !== this.lastView;
        this.lastView = oC, this.opening && null !== oC && oC.state !== KC.od.None && oC.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, AC.g)()), this.cropAsked ? (this.cropAsked = !1, null !== oC && oC.state === KC.od.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== oC && oC.state !== KC.od.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const PC = 0 === this.settleFrames && 0 === (null !== (CC = null === (DC = (lC = this.deps).meshPending) || void 0 === DC ? void 0 : DC.call(lC)) && void 0 !== CC ? CC : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && PC && this.release("opening"), this.holds.has("seek") && PC && this.release("seek"), this.holds.has("crop") && !this.cropRunning && PC && this.release("crop");
        const LC = this.now();
        for (const [AC, KC] of this.holds) !bC.has(AC) && LC - KC >= vC && this.release(AC);
        this.saveRefused && !this.cropping && this.saveFailed(!1), aC && this.deps.onChange()
      }
      cropped() {
        (0, AC.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(CC) {
        switch (CC.reason) {
          case KC.cd.TooLarge:
            break;
          case KC.cd.Open:
          case KC.cd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const DC = (0, PC.f)(CC.version) ? oC.d.replayTooOld : oC.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(DC), this.settleOpen(new Error(DC.text));
            break
          }
          case KC.cd.Crop:
            if (CC.code === KC.$c.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(oC.d.cropFailed);
            break;
          case KC.cd.ModuleTrap:
          case KC.cd.ModuleLoad:
          case KC.cd.Port:
            this.moduleEnded(CC.reason === KC.cd.ModuleTrap ? oC.d.coreStopped : oC.d.cantOpen);
            break;
          case KC.cd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${CC.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(CC) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(CC), this.settleOpen(new Error(CC.text))
      }
      saveDone(CC) {
        const DC = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === DC || void 0 === DC || DC.resolve(CC)
      }
      saveFailed(CC) {
        this.rejectSave(new Error(CC ? oC.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(CC) {
        CC && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(oC.d.cropBusy.text)) : this.deps.notify(oC.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(CC) {
        const DC = this.pendingOpen;
        this.pendingOpen = null, null === CC ? null === DC || void 0 === DC || DC.resolve() : null === DC || void 0 === DC || DC.reject(CC)
      }
      rejectSave(CC) {
        const DC = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === DC || void 0 === DC || DC.reject(CC)
      }
      hold(CC) {
        const DC = 0 === this.holds.size;
        this.holds.set(CC, this.now()), DC && this.deps.setHoldDraws(!0)
      }
      release(CC) {
        this.holds.delete(CC) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);