export const id = 86;
export const ids = [86];
export const modules = {
  42428: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => jD,
      h: () => tD
    });
    var kD = FD(723),
      sD = FD(27),
      UD = FD(12289);
    const xD = "replayFileKeptForReload",
      dD = "replayFileKeptForReloadAt",
      uD = "replayFileKeptForReloadTab",
      pD = 3e5,
      zD = 5e3;
    async function jD(DD, JD) {
      const FD = Date.now(),
        UD = {
          at: FD,
          bytes: DD,
          source: JD
        },
        pD = await Promise.race([(async () => await sD.d.setItem(dD, FD) && sD.d.setItem(xD, UD))(), (0, kD.I)(zD).then((() => !1))]);
      pD || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const jD = {
        at: FD,
        ej: pD
      };
      sD.l.setItem(uD, jD)
    }
    async function tD() {
      var DD;
      const JD = sD.l.getItem(uD);
      null !== JD && sD.l.removeItem(uD);
      const FD = Date.now(),
        kD = await sD.d.getItem(dD),
        zD = null !== JD && FD - JD.at <= pD,
        jD = null !== JD && kD === JD.at;
      let tD = null;
      if (null !== kD && (jD || ("number" !== typeof kD || FD - kD > pD)) && (tD = zD && jD && JD.ej ? await sD.d.getItem(xD) : null, await Promise.all([sD.d.removeItem(dD), sD.d.removeItem(xD)])), !zD) return null;
      if ((null === (DD = tD) || void 0 === DD ? void 0 : DD.at) !== JD.at) throw new Error(UD.e.replayNotKept.text);
      return {
        bytes: tD.bytes,
        source: tD.source
      }
    }
  },
  42420: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD,
      e: () => UD,
      i: () => sD
    });
    const kD = [9];

    function sD(DD) {
      return kD.includes(DD)
    }

    function UD(DD) {
      return null !== DD && DD >= 3 && DD < kD[0]
    }
  },
  66135: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      HOLD_TIMEOUT_MS: () => pD,
      ReplayViewer: () => jD
    });
    var kD = FD(12289),
      sD = FD(42428),
      UD = FD(42420),
      xD = FD(6951),
      dD = FD(7543),
      uD = FD(55327);
    const pD = 1e4,
      zD = new Set(["Ct"]);
    class jD {
      constructor(DD) {
        var JD;
        this.deps = DD, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (JD = DD.now) && void 0 !== JD ? JD : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== dD.md.None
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
        return this.cropping ? kD.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(DD, JD) {
        var FD, UD, xD, uD;
        const {
          client: pD
        } = this.deps;
        if (!this.playback) {
          if (!pD.setPlayback(!0)) throw new Error(kD.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const zD = this.epoch;
        let jD;
        try {
          var tD;
          jD = await pD.open(DD, (() => (0, sD.d)(DD, JD)), null !== (tD = JD.followEntityId) && void 0 !== tD ? tD : null)
        } finally {
          this.loadingOpens--
        }
        if (zD !== this.epoch && "reloading" !== jD) throw new Error(kD.e.coreStopped.text);
        if ("opening" !== jD) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const DD = function(DD) {
            switch (DD) {
              case "reloading":
                return null;
              case "stopped":
              case dD.fd.ModuleTrap:
                return kD.e.coreStopped;
              case dD.fd.ModuleLoad:
                return kD.e.viewerLoadFailed;
              case dD.fd.TooLarge:
                return kD.e.cantOpen
            }
          }(jD);
          if (null === DD) return;
          throw new Error(DD.text)
        }
        return this.rejectSave(new Error(kD.e.saveClosed.text)), this.fileName = null !== (FD = null !== (UD = JD.fileName) && void 0 !== UD ? UD : null === (xD = JD.fileHandle) || void 0 === xD ? void 0 : xD.name) && void 0 !== FD ? FD : null, this.fileHandle = null !== (uD = JD.fileHandle) && void 0 !== uD ? uD : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((DD, JD) => {
          this.pendingOpen = {
            resolve: DD,
            reject: JD
          }
        }))
      }
      play() {
        this.holds.has("Ct") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Ct")
      }
      seek(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FD = this.lastView;
        null !== FD && (JD || DD < FD.Yj) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(DD, JD)
      }
      setSpeed(DD) {
        this.deps.client.setSpeed(DD)
      }
      setCameraMode(DD) {
        this.deps.client.setCameraMode(DD)
      }
      cycleCameraMode() {
        const DD = this.lastView;
        null !== DD && DD.state !== dD.md.None && this.setCameraMode(uD.c[(uD.c.indexOf(DD.cameraMode) + 1) % uD.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(DD) {
        this.edited(this.deps.client.setKeyframe(DD))
      }
      moveKeyframe(DD, JD) {
        this.edited(this.deps.client.moveKeyframe(DD, JD))
      }
      deleteKeyframes(DD, JD) {
        this.edited(this.deps.client.deleteKeyframes(DD, JD))
      }
      setMark(DD) {
        this.edited(this.deps.client.setMark(DD))
      }
      crop(DD, JD) {
        return !(JD <= DD) && (null !== this.pendingSave ? (this.deps.notify(kD.e.saveBusy), !1) : !!this.deps.client.crop(DD, JD) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(kD.e.saveBusy.text)) : new Promise(((DD, JD) => {
          const FD = {
            resolve: DD,
            reject: JD
          };
          this.pendingSave = FD, this.editsAtSave = this.edits, this.deps.client.save((0, uD.g)()).then((DD => {
            this.pendingSave === FD && this.saveStarted(DD)
          }), (DD => {
            this.pendingSave === FD && this.rejectSave(DD instanceof Error ? DD : new Error(String(DD)))
          }))
        }))
      }
      saveStarted(DD) {
        switch (DD) {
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
      markSaved(DD, JD) {
        var FD, kD;
        this.fileHandle = DD, this.fileName = null !== (FD = null !== (kD = null === DD || void 0 === DD ? void 0 : DD.name) && void 0 !== kD ? kD : JD) && void 0 !== FD ? FD : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(kD.e.coreStopped.text)), this.rejectSave(new Error(kD.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var DD, JD, FD;
        const kD = this.deps.client.view(),
          sD = kD !== this.lastView;
        this.lastView = kD, this.opening && null !== kD && kD.state !== dD.md.None && kD.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, xD.d)()), this.cropAsked ? (this.cropAsked = !1, null !== kD && kD.state === dD.md.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== kD && kD.state !== dD.md.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const UD = 0 === this.settleFrames && 0 === (null !== (DD = null === (JD = (FD = this.deps).meshPending) || void 0 === JD ? void 0 : JD.call(FD)) && void 0 !== DD ? DD : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && UD && this.release("opening"), this.holds.has("seek") && UD && this.release("seek"), this.holds.has("crop") && !this.cropRunning && UD && this.release("crop");
        const uD = this.now();
        for (const [xD, dD] of this.holds) !zD.has(xD) && uD - dD >= pD && this.release(xD);
        this.saveRefused && !this.cropping && this.saveFailed(!1), sD && this.deps.onChange()
      }
      cropped() {
        (0, xD.d)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(DD) {
        switch (DD.reason) {
          case dD.fd.TooLarge:
            break;
          case dD.fd.Open:
          case dD.fd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const JD = (0, UD.e)(DD.version) ? kD.e.replayTooOld : kD.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(JD), this.settleOpen(new Error(JD.text));
            break
          }
          case dD.fd.Crop:
            if (DD.code === dD.ed.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(kD.e.cropFailed);
            break;
          case dD.fd.ModuleTrap:
          case dD.fd.ModuleLoad:
          case dD.fd.Port:
            this.moduleEnded(DD.reason === dD.fd.ModuleTrap ? kD.e.coreStopped : kD.e.cantOpen);
            break;
          case dD.fd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${DD.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(DD) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(DD), this.settleOpen(new Error(DD.text))
      }
      saveDone(DD) {
        const JD = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === JD || void 0 === JD || JD.resolve(DD)
      }
      saveFailed(DD) {
        this.rejectSave(new Error(DD ? kD.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(DD) {
        DD && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(kD.e.cropBusy.text)) : this.deps.notify(kD.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(DD) {
        const JD = this.pendingOpen;
        this.pendingOpen = null, null === DD ? null === JD || void 0 === JD || JD.resolve() : null === JD || void 0 === JD || JD.reject(DD)
      }
      rejectSave(DD) {
        const JD = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === JD || void 0 === JD || JD.reject(DD)
      }
      hold(DD) {
        const JD = 0 === this.holds.size;
        this.holds.set(DD, this.now()), JD && this.deps.setHoldDraws(!0)
      }
      release(DD) {
        this.holds.delete(DD) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);