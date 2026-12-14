export const id = 83;
export const ids = [83];
export const modules = {
  40740: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => hT,
      e: () => mT
    });
    var dT = NT(727),
      yT = NT(46),
      rT = NT(11707);
    const xT = "replayFileKeptForReload",
      YT = "replayFileKeptForReloadAt",
      GT = "replayFileKeptForReloadTab",
      oT = 3e5,
      VT = 5e3;
    async function hT(TT, wT) {
      const NT = Date.now(),
        rT = {
          at: NT,
          bytes: TT,
          source: wT
        },
        oT = await Promise.race([(async () => await yT.e.setItem(YT, NT) && yT.e.setItem(xT, rT))(), (0, dT.w)(VT).then((() => !1))]);
      oT || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const hT = {
        at: NT,
        gh: oT
      };
      yT.k.setItem(GT, hT)
    }
    async function mT() {
      var TT;
      const wT = yT.k.getItem(GT);
      null !== wT && yT.k.removeItem(GT);
      const NT = Date.now(),
        dT = await yT.e.getItem(YT),
        VT = null !== wT && NT - wT.at <= oT,
        hT = null !== wT && dT === wT.at;
      let mT = null;
      if (null !== dT && (hT || ("number" !== typeof dT || NT - dT > oT)) && (mT = VT && hT && wT.gh ? await yT.e.getItem(xT) : null, await Promise.all([yT.e.removeItem(YT), yT.e.removeItem(xT)])), !VT) return null;
      if ((null === (TT = mT) || void 0 === TT ? void 0 : TT.at) !== wT.at) throw new Error(rT.e.replayNotKept.text);
      return {
        bytes: mT.bytes,
        source: mT.source
      }
    }
  },
  40737: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      g: () => rT,
      j: () => yT
    });
    const dT = [9];

    function yT(TT) {
      return dT.includes(TT)
    }

    function rT(TT) {
      return null !== TT && TT >= 3 && TT < dT[0]
    }
  },
  63952: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      HOLD_TIMEOUT_MS: () => oT,
      ReplayViewer: () => hT
    });
    var dT = NT(11707),
      yT = NT(40740),
      rT = NT(40737),
      xT = NT(6712),
      YT = NT(7249),
      GT = NT(52994);
    const oT = 1e4,
      VT = new Set(["zm"]);
    class hT {
      constructor(TT) {
        var wT;
        this.deps = TT, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (wT = TT.now) && void 0 !== wT ? wT : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== YT.xd.None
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
        return this.cropping ? dT.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(TT, wT) {
        var NT, rT, xT, GT;
        const {
          client: oT
        } = this.deps;
        if (!this.playback) {
          if (!oT.setPlayback(!0)) throw new Error(dT.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const VT = this.epoch;
        let hT;
        try {
          var mT;
          hT = await oT.open(TT, (() => (0, yT.b)(TT, wT)), null !== (mT = wT.followEntityId) && void 0 !== mT ? mT : null)
        } finally {
          this.loadingOpens--
        }
        if (VT !== this.epoch && "reloading" !== hT) throw new Error(dT.e.coreStopped.text);
        if ("opening" !== hT) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const TT = function(TT) {
            switch (TT) {
              case "reloading":
                return null;
              case "stopped":
              case YT.ld.ModuleTrap:
                return dT.e.coreStopped;
              case YT.ld.ModuleLoad:
                return dT.e.viewerLoadFailed;
              case YT.ld.TooLarge:
                return dT.e.cantOpen
            }
          }(hT);
          if (null === TT) return;
          throw new Error(TT.text)
        }
        return this.rejectSave(new Error(dT.e.saveClosed.text)), this.fileName = null !== (NT = null !== (rT = wT.fileName) && void 0 !== rT ? rT : null === (xT = wT.fileHandle) || void 0 === xT ? void 0 : xT.name) && void 0 !== NT ? NT : null, this.fileHandle = null !== (GT = wT.fileHandle) && void 0 !== GT ? GT : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((TT, wT) => {
          this.pendingOpen = {
            resolve: TT,
            reject: wT
          }
        }))
      }
      play() {
        this.holds.has("zm") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("zm")
      }
      seek(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const NT = this.lastView;
        null !== NT && (wT || TT < NT.wm) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(TT, wT)
      }
      setSpeed(TT) {
        this.deps.client.setSpeed(TT)
      }
      setCameraMode(TT) {
        this.deps.client.setCameraMode(TT)
      }
      cycleCameraMode() {
        const TT = this.lastView;
        null !== TT && TT.state !== YT.xd.None && this.setCameraMode(GT.e[(GT.e.indexOf(TT.cameraMode) + 1) % GT.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(TT) {
        this.edited(this.deps.client.setKeyframe(TT))
      }
      moveKeyframe(TT, wT) {
        this.edited(this.deps.client.moveKeyframe(TT, wT))
      }
      deleteKeyframes(TT, wT) {
        this.edited(this.deps.client.deleteKeyframes(TT, wT))
      }
      setMark(TT) {
        this.edited(this.deps.client.setMark(TT))
      }
      crop(TT, wT) {
        return !(wT <= TT) && (null !== this.pendingSave ? (this.deps.notify(dT.e.saveBusy), !1) : !!this.deps.client.crop(TT, wT) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(dT.e.saveBusy.text)) : new Promise(((TT, wT) => {
          const NT = {
            resolve: TT,
            reject: wT
          };
          this.pendingSave = NT, this.editsAtSave = this.edits, this.deps.client.save((0, GT.i)()).then((TT => {
            this.pendingSave === NT && this.saveStarted(TT)
          }), (TT => {
            this.pendingSave === NT && this.rejectSave(TT instanceof Error ? TT : new Error(String(TT)))
          }))
        }))
      }
      saveStarted(TT) {
        switch (TT) {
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
      markSaved(TT, wT) {
        var NT, dT;
        this.fileHandle = TT, this.fileName = null !== (NT = null !== (dT = null === TT || void 0 === TT ? void 0 : TT.name) && void 0 !== dT ? dT : wT) && void 0 !== NT ? NT : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(dT.e.coreStopped.text)), this.rejectSave(new Error(dT.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var TT, wT, NT;
        const dT = this.deps.client.view(),
          yT = dT !== this.lastView;
        this.lastView = dT, this.opening && null !== dT && dT.state !== YT.xd.None && dT.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, xT.i)()), this.cropAsked ? (this.cropAsked = !1, null !== dT && dT.state === YT.xd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== dT && dT.state !== YT.xd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const rT = 0 === this.settleFrames && 0 === (null !== (TT = null === (wT = (NT = this.deps).meshPending) || void 0 === wT ? void 0 : wT.call(NT)) && void 0 !== TT ? TT : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && rT && this.release("opening"), this.holds.has("seek") && rT && this.release("seek"), this.holds.has("crop") && !this.cropRunning && rT && this.release("crop");
        const GT = this.now();
        for (const [xT, YT] of this.holds) !VT.has(xT) && GT - YT >= oT && this.release(xT);
        this.saveRefused && !this.cropping && this.saveFailed(!1), yT && this.deps.onChange()
      }
      cropped() {
        (0, xT.i)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(TT) {
        switch (TT.reason) {
          case YT.ld.TooLarge:
            break;
          case YT.ld.Open:
          case YT.ld.NothingStaged: {
            this.opening = !1, this.release("opening");
            const wT = (0, rT.g)(TT.version) ? dT.e.replayTooOld : dT.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(wT), this.settleOpen(new Error(wT.text));
            break
          }
          case YT.ld.Crop:
            if (TT.code === YT.jd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(dT.e.cropFailed);
            break;
          case YT.ld.ModuleTrap:
          case YT.ld.ModuleLoad:
          case YT.ld.Port:
            this.moduleEnded(TT.reason === YT.ld.ModuleTrap ? dT.e.coreStopped : dT.e.cantOpen);
            break;
          case YT.ld.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${TT.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(TT) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(TT), this.settleOpen(new Error(TT.text))
      }
      saveDone(TT) {
        const wT = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === wT || void 0 === wT || wT.resolve(TT)
      }
      saveFailed(TT) {
        this.rejectSave(new Error(TT ? dT.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(TT) {
        TT && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(dT.e.cropBusy.text)) : this.deps.notify(dT.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(TT) {
        const wT = this.pendingOpen;
        this.pendingOpen = null, null === TT ? null === wT || void 0 === wT || wT.resolve() : null === wT || void 0 === wT || wT.reject(TT)
      }
      rejectSave(TT) {
        const wT = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === wT || void 0 === wT || wT.reject(TT)
      }
      hold(TT) {
        const wT = 0 === this.holds.size;
        this.holds.set(TT, this.now()), wT && this.deps.setHoldDraws(!0)
      }
      release(TT) {
        this.holds.delete(TT) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);