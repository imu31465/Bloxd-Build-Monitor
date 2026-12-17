export const id = 88;
export const ids = [88];
export const modules = {
  42394: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => LO,
      d: () => gO
    });
    var TO = MO(675),
      SO = MO(27),
      HO = MO(12899);
    const IO = "replayFileKeptForReload",
      uO = "replayFileKeptForReloadAt",
      kO = "replayFileKeptForReloadTab",
      aO = 3e5,
      QO = 5e3;
    async function LO(OO, DO) {
      const MO = Date.now(),
        HO = {
          at: MO,
          bytes: OO,
          source: DO
        },
        aO = await Promise.race([(async () => await SO.f.setItem(uO, MO) && SO.f.setItem(IO, HO))(), (0, TO.G)(QO).then((() => !1))]);
      aO || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const LO = {
        at: MO,
        LL: aO
      };
      SO.i.setItem(kO, LO)
    }
    async function gO() {
      var OO;
      const DO = SO.i.getItem(kO);
      null !== DO && SO.i.removeItem(kO);
      const MO = Date.now(),
        TO = await SO.f.getItem(uO),
        QO = null !== DO && MO - DO.at <= aO,
        LO = null !== DO && TO === DO.at;
      let gO = null;
      if (null !== TO && (LO || ("number" !== typeof TO || MO - TO > aO)) && (gO = QO && LO && DO.LL ? await SO.f.getItem(IO) : null, await Promise.all([SO.f.removeItem(uO), SO.f.removeItem(IO)])), !QO) return null;
      if ((null === (OO = gO) || void 0 === OO ? void 0 : OO.at) !== DO.at) throw new Error(HO.e.replayNotKept.text);
      return {
        bytes: gO.bytes,
        source: gO.source
      }
    }
  },
  42387: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO,
      e: () => HO,
      h: () => SO
    });
    const TO = [9];

    function SO(OO) {
      return TO.includes(OO)
    }

    function HO(OO) {
      return null !== OO && OO >= 3 && OO < TO[0]
    }
  },
  66290: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      HOLD_TIMEOUT_MS: () => aO,
      ReplayViewer: () => LO
    });
    var TO = MO(12899),
      SO = MO(42394),
      HO = MO(42387),
      IO = MO(7215),
      uO = MO(7734),
      kO = MO(55411);
    const aO = 1e4,
      QO = new Set(["Xg"]);
    class LO {
      constructor(OO) {
        var DO;
        this.deps = OO, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (DO = OO.now) && void 0 !== DO ? DO : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== uO.jd.None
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
        return this.cropping ? TO.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(OO, DO) {
        var MO, HO, IO, kO;
        const {
          client: aO
        } = this.deps;
        if (!this.playback) {
          if (!aO.setPlayback(!0)) throw new Error(TO.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const QO = this.epoch;
        let LO;
        try {
          var gO;
          LO = await aO.open(OO, (() => (0, SO.c)(OO, DO)), null !== (gO = DO.followEntityId) && void 0 !== gO ? gO : null)
        } finally {
          this.loadingOpens--
        }
        if (QO !== this.epoch && "reloading" !== LO) throw new Error(TO.e.coreStopped.text);
        if ("opening" !== LO) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const OO = function(OO) {
            switch (OO) {
              case "reloading":
                return null;
              case "stopped":
              case uO._c.ModuleTrap:
                return TO.e.coreStopped;
              case uO._c.ModuleLoad:
                return TO.e.viewerLoadFailed;
              case uO._c.TooLarge:
                return TO.e.cantOpen
            }
          }(LO);
          if (null === OO) return;
          throw new Error(OO.text)
        }
        return this.rejectSave(new Error(TO.e.saveClosed.text)), this.fileName = null !== (MO = null !== (HO = DO.fileName) && void 0 !== HO ? HO : null === (IO = DO.fileHandle) || void 0 === IO ? void 0 : IO.name) && void 0 !== MO ? MO : null, this.fileHandle = null !== (kO = DO.fileHandle) && void 0 !== kO ? kO : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((OO, DO) => {
          this.pendingOpen = {
            resolve: OO,
            reject: DO
          }
        }))
      }
      play() {
        this.holds.has("Xg") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Xg")
      }
      seek(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const MO = this.lastView;
        null !== MO && (DO || OO < MO.fL) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(OO, DO)
      }
      setSpeed(OO) {
        this.deps.client.setSpeed(OO)
      }
      setCameraMode(OO) {
        this.deps.client.setCameraMode(OO)
      }
      cycleCameraMode() {
        const OO = this.lastView;
        null !== OO && OO.state !== uO.jd.None && this.setCameraMode(kO.d[(kO.d.indexOf(OO.cameraMode) + 1) % kO.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(OO) {
        this.edited(this.deps.client.setKeyframe(OO))
      }
      moveKeyframe(OO, DO) {
        this.edited(this.deps.client.moveKeyframe(OO, DO))
      }
      deleteKeyframes(OO, DO) {
        this.edited(this.deps.client.deleteKeyframes(OO, DO))
      }
      setMark(OO) {
        this.edited(this.deps.client.setMark(OO))
      }
      crop(OO, DO) {
        return !(DO <= OO) && (null !== this.pendingSave ? (this.deps.notify(TO.e.saveBusy), !1) : !!this.deps.client.crop(OO, DO) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(TO.e.saveBusy.text)) : new Promise(((OO, DO) => {
          const MO = {
            resolve: OO,
            reject: DO
          };
          this.pendingSave = MO, this.editsAtSave = this.edits, this.deps.client.save((0, kO.e)()).then((OO => {
            this.pendingSave === MO && this.saveStarted(OO)
          }), (OO => {
            this.pendingSave === MO && this.rejectSave(OO instanceof Error ? OO : new Error(String(OO)))
          }))
        }))
      }
      saveStarted(OO) {
        switch (OO) {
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
      markSaved(OO, DO) {
        var MO, TO;
        this.fileHandle = OO, this.fileName = null !== (MO = null !== (TO = null === OO || void 0 === OO ? void 0 : OO.name) && void 0 !== TO ? TO : DO) && void 0 !== MO ? MO : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(TO.e.coreStopped.text)), this.rejectSave(new Error(TO.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var OO, DO, MO;
        const TO = this.deps.client.view(),
          SO = TO !== this.lastView;
        this.lastView = TO, this.opening && null !== TO && TO.state !== uO.jd.None && TO.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, IO.f)()), this.cropAsked ? (this.cropAsked = !1, null !== TO && TO.state === uO.jd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== TO && TO.state !== uO.jd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const HO = 0 === this.settleFrames && 0 === (null !== (OO = null === (DO = (MO = this.deps).meshPending) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && HO && this.release("opening"), this.holds.has("seek") && HO && this.release("seek"), this.holds.has("crop") && !this.cropRunning && HO && this.release("crop");
        const kO = this.now();
        for (const [IO, uO] of this.holds) !QO.has(IO) && kO - uO >= aO && this.release(IO);
        this.saveRefused && !this.cropping && this.saveFailed(!1), SO && this.deps.onChange()
      }
      cropped() {
        (0, IO.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(OO) {
        switch (OO.reason) {
          case uO._c.TooLarge:
            break;
          case uO._c.Open:
          case uO._c.NothingStaged: {
            this.opening = !1, this.release("opening");
            const DO = (0, HO.e)(OO.version) ? TO.e.replayTooOld : TO.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(DO), this.settleOpen(new Error(DO.text));
            break
          }
          case uO._c.Crop:
            if (OO.code === uO.Zc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(TO.e.cropFailed);
            break;
          case uO._c.ModuleTrap:
          case uO._c.ModuleLoad:
          case uO._c.Port:
            this.moduleEnded(OO.reason === uO._c.ModuleTrap ? TO.e.coreStopped : TO.e.cantOpen);
            break;
          case uO._c.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${OO.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(OO) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(OO), this.settleOpen(new Error(OO.text))
      }
      saveDone(OO) {
        const DO = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === DO || void 0 === DO || DO.resolve(OO)
      }
      saveFailed(OO) {
        this.rejectSave(new Error(OO ? TO.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(OO) {
        OO && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(TO.e.cropBusy.text)) : this.deps.notify(TO.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(OO) {
        const DO = this.pendingOpen;
        this.pendingOpen = null, null === OO ? null === DO || void 0 === DO || DO.resolve() : null === DO || void 0 === DO || DO.reject(OO)
      }
      rejectSave(OO) {
        const DO = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === DO || void 0 === DO || DO.reject(OO)
      }
      hold(OO) {
        const DO = 0 === this.holds.size;
        this.holds.set(OO, this.now()), DO && this.deps.setHoldDraws(!0)
      }
      release(OO) {
        this.holds.delete(OO) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);