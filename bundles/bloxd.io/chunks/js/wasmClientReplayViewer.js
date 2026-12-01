export const id = 77;
export const ids = [77];
export const modules = {
  39160: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Nr,
      f: () => yr
    });
    var pr = tr(674),
      sr = tr(50),
      Kr = tr(10371);
    const Cr = "replayFileKeptForReload",
      br = "replayFileKeptForReloadAt",
      kr = "replayFileKeptForReloadTab",
      Sr = 3e5,
      Rr = 5e3;
    async function Nr(rr, Lr) {
      const tr = Date.now(),
        Kr = {
          at: tr,
          bytes: rr,
          source: Lr
        },
        Sr = await Promise.race([(async () => await sr.e.setItem(br, tr) && sr.e.setItem(Cr, Kr))(), (0, pr.ab)(Rr).then((() => !1))]);
      Sr || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Nr = {
        at: tr,
        eN: Sr
      };
      sr.l.setItem(kr, Nr)
    }
    async function yr() {
      var rr;
      const Lr = sr.l.getItem(kr);
      null !== Lr && sr.l.removeItem(kr);
      const tr = Date.now(),
        pr = await sr.e.getItem(br),
        Rr = null !== Lr && tr - Lr.at <= Sr,
        Nr = null !== Lr && pr === Lr.at;
      let yr = null;
      if (null !== pr && (Nr || ("number" !== typeof pr || tr - pr > Sr)) && (yr = Rr && Nr && Lr.eN ? await sr.e.getItem(Cr) : null, await Promise.all([sr.e.removeItem(br), sr.e.removeItem(Cr)])), !Rr) return null;
      if ((null === (rr = yr) || void 0 === rr ? void 0 : rr.at) !== Lr.at) throw new Error(Kr.d.replayNotKept.text);
      return {
        bytes: yr.bytes,
        source: yr.source
      }
    }
  },
  39145: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      g: () => Kr,
      h: () => sr
    });
    const pr = [9];

    function sr(rr) {
      return pr.includes(rr)
    }

    function Kr(rr) {
      return null !== rr && rr >= 3 && rr < pr[0]
    }
  },
  39172: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      h: () => sr
    });
    const pr = "data-replay-ui-active",
      sr = [{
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
  39181: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Sr,
      g: () => Nr,
      h: () => Rr
    });
    var pr = tr(26),
      sr = tr(33),
      Kr = tr(39172);

    function Cr() {
      const rr = {};
      for (const {
          group: Lr
        }
        of Kr.h) rr[Lr] = !0;
      return rr
    }
    let br = Cr();

    function kr() {
      sr.l.qN("replayViewer|uiVisibilityChanged")
    }

    function Sr() {
      return br
    }

    function Rr(rr, Lr) {
      br[rr] !== Lr && (br = {
        ...br,
        [rr]: Lr
      }, "nametag" === rr && pr.d.set({
        areNametagsHidden: !Lr
      }), kr())
    }

    function Nr() {
      br = Cr(), pr.d.set({
        areNametagsHidden: !1
      }), kr()
    }
  },
  65477: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      HOLD_TIMEOUT_MS: () => Sr,
      ReplayViewer: () => Nr
    });
    var pr = tr(10371),
      sr = tr(39160),
      Kr = tr(39145),
      Cr = tr(39181),
      br = tr(6077),
      kr = tr(52894);
    const Sr = 1e4,
      Rr = new Set(["FB"]);
    class Nr {
      constructor(rr) {
        var Lr;
        this.deps = rr, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Lr = rr.now) && void 0 !== Lr ? Lr : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== br.wd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get QS() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? pr.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(rr, Lr) {
        var tr, Kr, Cr, kr;
        const {
          client: Sr
        } = this.deps;
        if (!this.playback) {
          if (!Sr.setPlayback(!0)) throw new Error(pr.d.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const Rr = this.epoch;
        let Nr;
        try {
          Nr = await Sr.open(rr, (() => (0, sr.b)(rr, Lr)))
        } finally {
          this.loadingOpens--
        }
        if (Rr !== this.epoch && "reloading" !== Nr) throw new Error(pr.d.coreStopped.text);
        if ("opening" !== Nr) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const rr = function(rr) {
            switch (rr) {
              case "reloading":
                return null;
              case "stopped":
              case br.nd.ModuleTrap:
                return pr.d.coreStopped;
              case br.nd.ModuleLoad:
                return pr.d.viewerLoadFailed;
              case br.nd.TooLarge:
                return pr.d.cantOpen
            }
          }(Nr);
          if (null === rr) return;
          throw new Error(rr.text)
        }
        return this.rejectSave(new Error(pr.d.saveClosed.text)), this.fileName = null !== (tr = null !== (Kr = Lr.fileName) && void 0 !== Kr ? Kr : null === (Cr = Lr.fileHandle) || void 0 === Cr ? void 0 : Cr.name) && void 0 !== tr ? tr : null, this.fileHandle = null !== (kr = Lr.fileHandle) && void 0 !== kr ? kr : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((rr, Lr) => {
          this.pendingOpen = {
            resolve: rr,
            reject: Lr
          }
        }))
      }
      play() {
        this.holds.has("FB") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("FB")
      }
      seek(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = this.lastView;
        null !== tr && (Lr || rr < tr.ON) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(rr, Lr)
      }
      setSpeed(rr) {
        this.deps.client.setSpeed(rr)
      }
      setCameraMode(rr) {
        this.deps.client.setCameraMode(rr)
      }
      cycleCameraMode() {
        const rr = this.lastView;
        null !== rr && rr.state !== br.wd.None && this.setCameraMode(kr.d[(kr.d.indexOf(rr.cameraMode) + 1) % kr.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(rr) {
        this.edited(this.deps.client.setKeyframe(rr))
      }
      moveKeyframe(rr, Lr) {
        this.edited(this.deps.client.moveKeyframe(rr, Lr))
      }
      deleteKeyframes(rr, Lr) {
        this.edited(this.deps.client.deleteKeyframes(rr, Lr))
      }
      setMark(rr) {
        this.edited(this.deps.client.setMark(rr))
      }
      crop(rr, Lr) {
        return !(Lr <= rr) && (null !== this.pendingSave ? (this.deps.notify(pr.d.saveBusy), !1) : !!this.deps.client.crop(rr, Lr) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(pr.d.saveBusy.text)) : new Promise(((rr, Lr) => {
          const tr = {
            resolve: rr,
            reject: Lr
          };
          this.pendingSave = tr, this.editsAtSave = this.edits, this.deps.client.save((0, kr.e)()).then((rr => {
            this.pendingSave === tr && this.saveStarted(rr)
          }), (rr => {
            this.pendingSave === tr && this.rejectSave(rr instanceof Error ? rr : new Error(String(rr)))
          }))
        }))
      }
      saveStarted(rr) {
        switch (rr) {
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
      markSaved(rr, Lr) {
        var tr, pr;
        this.fileHandle = rr, this.fileName = null !== (tr = null !== (pr = null === rr || void 0 === rr ? void 0 : rr.name) && void 0 !== pr ? pr : Lr) && void 0 !== tr ? tr : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(pr.d.coreStopped.text)), this.rejectSave(new Error(pr.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var rr, Lr, tr;
        const pr = this.deps.client.view(),
          sr = pr !== this.lastView;
        this.lastView = pr, this.opening && null !== pr && pr.state !== br.wd.None && pr.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Cr.g)()), this.cropAsked ? (this.cropAsked = !1, null !== pr && pr.state === br.wd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== pr && pr.state !== br.wd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Kr = 0 === this.settleFrames && 0 === (null !== (rr = null === (Lr = (tr = this.deps).meshPending) || void 0 === Lr ? void 0 : Lr.call(tr)) && void 0 !== rr ? rr : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Kr && this.release("opening"), this.holds.has("seek") && Kr && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Kr && this.release("crop");
        const kr = this.now();
        for (const [Cr, br] of this.holds) !Rr.has(Cr) && kr - br >= Sr && this.release(Cr);
        this.saveRefused && !this.cropping && this.saveFailed(!1), sr && this.deps.onChange()
      }
      cropped() {
        (0, Cr.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(rr) {
        switch (rr.reason) {
          case br.nd.TooLarge:
            break;
          case br.nd.Open:
          case br.nd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Lr = (0, Kr.g)(rr.version) ? pr.d.replayTooOld : pr.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(Lr), this.settleOpen(new Error(Lr.text));
            break
          }
          case br.nd.Crop:
            if (rr.code === br.kd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(pr.d.cropFailed);
            break;
          case br.nd.ModuleTrap:
          case br.nd.ModuleLoad:
          case br.nd.Port:
            this.moduleEnded(rr.reason === br.nd.ModuleTrap ? pr.d.coreStopped : pr.d.cantOpen);
            break;
          case br.nd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${rr.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(rr) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(rr), this.settleOpen(new Error(rr.text))
      }
      saveDone(rr) {
        const Lr = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Lr || void 0 === Lr || Lr.resolve(rr)
      }
      saveFailed(rr) {
        this.rejectSave(new Error(rr ? pr.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(rr) {
        rr && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(pr.d.cropBusy.text)) : this.deps.notify(pr.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(rr) {
        const Lr = this.pendingOpen;
        this.pendingOpen = null, null === rr ? null === Lr || void 0 === Lr || Lr.resolve() : null === Lr || void 0 === Lr || Lr.reject(rr)
      }
      rejectSave(rr) {
        const Lr = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Lr || void 0 === Lr || Lr.reject(rr)
      }
      hold(rr) {
        const Lr = 0 === this.holds.size;
        this.holds.set(rr, this.now()), Lr && this.deps.setHoldDraws(!0)
      }
      release(rr) {
        this.holds.delete(rr) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);