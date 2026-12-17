export const id = 96;
export const ids = [88, 96, 134];
export const modules = {
  39361: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      f: () => pU,
      g: () => TU,
      j: () => wU,
      k: () => KU
    });
    var nU = eU(113),
      FU = eU(2440);
    const OU = ".bloxdreplay",
      pU = "application/octet-stream";

    function KU() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${OU}`
    }

    function TU() {
      return !(0, nU.isMobileApp)()
    }

    function wU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU();
      return (0, FU.e)(new Blob([UU], {
        type: pU
      }), jU), jU
    }
  },
  42757: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU,
      g: () => AU
    });
    var nU = eU(783),
      FU = eU(32),
      OU = eU(13204);
    const pU = "replayFileKeptForReload",
      KU = "replayFileKeptForReloadAt",
      TU = "replayFileKeptForReloadTab",
      wU = 3e5,
      qU = 5e3;
    async function uU(UU, jU) {
      const eU = Date.now(),
        OU = {
          at: eU,
          bytes: UU,
          source: jU
        },
        wU = await Promise.race([(async () => await FU.d.setItem(KU, eU) && FU.d.setItem(pU, OU))(), (0, nU.L)(qU).then((() => !1))]);
      wU || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const uU = {
        at: eU,
        Wu: wU
      };
      FU.h.setItem(TU, uU)
    }
    async function AU() {
      var UU;
      const jU = FU.h.getItem(TU);
      null !== jU && FU.h.removeItem(TU);
      const eU = Date.now(),
        nU = await FU.d.getItem(KU),
        qU = null !== jU && eU - jU.at <= wU,
        uU = null !== jU && nU === jU.at;
      let AU = null;
      if (null !== nU && (uU || ("number" !== typeof nU || eU - nU > wU)) && (AU = qU && uU && jU.Wu ? await FU.d.getItem(pU) : null, await Promise.all([FU.d.removeItem(KU), FU.d.removeItem(pU)])), !qU) return null;
      if ((null === (UU = AU) || void 0 === UU ? void 0 : UU.at) !== jU.at) throw new Error(OU.c.replayNotKept.text);
      return {
        bytes: AU.bytes,
        source: AU.source
      }
    }
  },
  42755: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      f: () => OU,
      i: () => FU
    });
    const nU = [9];

    function FU(UU) {
      return nU.includes(UU)
    }

    function OU(UU) {
      return null !== UU && UU >= 3 && UU < nU[0]
    }
  },
  13204: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      e: () => wU,
      f: () => qU,
      h: () => TU
    });
    var nU = eU(22);
    const FU = 1500,
      OU = 1e3,
      pU = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      KU = new Set(Object.values(pU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function TU(UU) {
      return UU instanceof Error && KU.has(UU.message) ? UU.message : void 0
    }

    function wU(UU) {
      nU.m.Au("hideBottomMessage", UU.text)
    }

    function qU(UU) {
      var jU;
      const eU = null !== (jU = UU.timeoutMs) && void 0 !== jU ? jU : "Error" === UU.type ? FU : OU;
      nU.m.Au("showBottomMessage", {
        message: UU.text,
        timeoutLength: eU,
        type: UU.type
      })
    }
  },
  8051: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      Howl: () => FU.Howl,
      Howler: () => FU.Howler,
      howlerOutput: () => TU,
      howlerResumed: () => LU,
      musicOutput: () => HU,
      readyAudioContext: () => cU,
      resumeHowler: () => RU,
      whenAudioOutput: () => aU
    });
    var nU, FU = eU(8058),
      OU = eU(2207),
      pU = eU(7371);
    const KU = FU.Howler,
      TU = KU;

    function wU() {
      var UU, jU;
      if (KU.ctx || !KU.usingWebAudio || "undefined" === typeof AudioContext || !(0, pU.o)()) return;
      const eU = navigator.audioSession;
      let nU;
      "auto" === (null === eU || void 0 === eU ? void 0 : eU.type) && (eU.type = "ambient");
      try {
        nU = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const FU = nU.createGain();
      FU.gain.setValueAtTime(KU._muted ? 0 : null !== (UU = KU._volume) && void 0 !== UU ? UU : 1, nU.currentTime), FU.connect(nU.destination), KU.ctx = nU, KU.masterGain = FU, null === (jU = KU._setup) || void 0 === jU || jU.call(KU)
    }
    KU._mobileUnloaded = !0;
    const qU = KU.volume.bind(FU.Howler);
    KU.volume = function() {
      return wU(), qU(...arguments)
    };
    const uU = KU.mute.bind(FU.Howler);
    KU.mute = UU => (wU(), uU(UU));
    const AU = FU.Howl.prototype,
      lU = AU.init;
    AU.init = function(UU) {
      return wU(), lU.call(this, UU)
    };
    let JU = [];
    const WU = KU._setup;

    function aU(UU) {
      KU.ctx && KU.masterGain ? UU() : JU.push(UU)
    }

    function zU() {
      for (; KU._html5AudioPool.length < KU.html5PoolSize;) {
        const UU = new Audio;
        UU._unlocked = !0, KU._releaseHtml5Audio(UU)
      }
      for (const jU of KU._howls)
        if (!jU._webAudio)
          for (const eU of jU._getSoundIds()) {
            var UU;
            const nU = null === (UU = jU._soundById(eU)) || void 0 === UU ? void 0 : UU._node;
            nU && !nU._unlocked && (nU._unlocked = !0, nU.load())
          }
    }
    KU._setup = function() {
      if (null === WU || void 0 === WU || WU.call(this), KU.ctx && KU.masterGain && JU.length > 0) {
        const jU = JU;
        JU = [];
        for (const eU of jU) try {
          eU()
        } catch (UU) {
          console.error("Audio output waiter failed", UU)
        }
      }
    }, (0, pU.o)() && (KU._unlockAudio = () => {
      const UU = KU.ctx;
      if (KU._audioUnlocked || !UU) return;
      KU.autoUnlock = !1;
      const jU = UU.createBuffer(1, 1, 22050);
      KU._scratchBuffer = jU;
      const eU = new AbortController;
      let nU = "afterPaint";
      const FU = () => {
          var nU;
          if (KU._audioUnlocked) return;
          null === (nU = KU._autoResume) || void 0 === nU || nU.call(KU);
          const FU = UU.createBufferSource();
          FU.buffer = jU, FU.connect(UU.destination), FU.start(0), UU.resume().catch((() => {})), FU.onended = () => {
            FU.disconnect(0), KU._audioUnlocked = !0, eU.abort();
            for (const UU of KU._howls) UU._emit("unlock")
          }
        },
        TU = () => {
          zU(), FU()
        },
        wU = jU => {
          if (zU(), "inTap" === nU) {
            if ("running" === UU.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), FU()
          } else "afterPaint" === nU && (nU = "queued", (0, OU.e)(jU.timeStamp, (() => {
            nU = "inTap", FU()
          })))
        };
      for (const OU of ["touchstart", "touchend"]) document.addEventListener(OU, TU, {
        capture: !0,
        signal: eU.signal
      });
      for (const OU of pU.e) document.addEventListener(OU, wU, {
        capture: !0,
        signal: eU.signal
      })
    });
    let fU = 0;
    const tU = null === (nU = KU._autoSuspend) || void 0 === nU ? void 0 : nU.bind(FU.Howler);

    function HU() {
      cU();
      const {
        ctx: UU,
        masterGain: jU
      } = KU;
      return UU && jU ? {
        ctx: UU,
        destination: jU,
        holdAwake: UU => {
          var jU, eU;
          (fU += UU ? 1 : -1, UU) ? null === (jU = KU._autoResume) || void 0 === jU || jU.call(KU): null === (eU = KU._autoSuspend) || void 0 === eU || eU.call(KU)
        },
        sleep: () => {
          var jU;
          if (fU > 0 || "suspending" === KU.state || "running" !== UU.state) return;
          DU(), null === (jU = KU._autoSuspend) || void 0 === jU || jU.call(KU);
          const eU = KU._suspendTimer;
          if (null === eU || void 0 === eU) return;
          clearTimeout(eU), KU._suspendTimer = null, KU.state = "suspending";
          const nU = () => {
            var UU, jU;
            (KU.state = "suspended", KU._resumeAfterSuspend) && (delete KU._resumeAfterSuspend, null === (UU = KU._autoResume) || void 0 === UU || UU.call(KU), null === (jU = KU._autoSuspend) || void 0 === jU || jU.call(KU))
          };
          UU.suspend().then(nU, nU)
        },
        wake: RU
      } : null
    }

    function DU() {
      KU._suspendTimer && (clearTimeout(KU._suspendTimer), KU._suspendTimer = null)
    }

    function RU() {
      const UU = KU.ctx;
      if (UU && "running" !== UU.state) {
        if ("suspending" === KU.state) return KU._resumeAfterSuspend = !0, void UU.resume().catch((() => {}));
        DU(), UU.resume().then(SU, (() => {}))
      }
    }

    function LU() {
      "suspending" !== KU.state ? SU() : KU._resumeAfterSuspend = !0
    }

    function SU() {
      var UU;
      KU.state = "running";
      for (const jU of KU._howls) jU._emit("resume");
      null === (UU = KU._autoSuspend) || void 0 === UU || UU.call(KU)
    }

    function cU() {
      var UU;
      (KU.volume(), KU.ctx && KU.autoUnlock) && (null === (UU = KU._unlockAudio) || void 0 === UU || UU.call(KU))
    }
    tU && (KU._autoSuspend = () => fU > 0 ? FU.Howler : tU()), Promise.all([eU.e(262), eU.e(261)]).then((() => eU(13536))).catch((UU => {
      console.error("Button click sound failed to load", UU)
    }))
  },
  55659: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU,
      e: () => FU
    });
    const nU = ["recording", "freecam", "keyframe"];

    function FU() {
      const UU = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(UU[1]) << 32n | BigInt(UU[0])
    }
  },
  66227: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      HOLD_TIMEOUT_MS: () => wU,
      ReplayViewer: () => uU
    });
    var nU = eU(13204),
      FU = eU(42757),
      OU = eU(42755),
      pU = eU(7383),
      KU = eU(7964),
      TU = eU(55659);
    const wU = 1e4,
      qU = new Set(["XA"]);
    class uU {
      constructor(UU) {
        var jU;
        this.deps = UU, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (jU = UU.now) && void 0 !== jU ? jU : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== KU.vd.None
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
        return this.cropping ? nU.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(UU, jU) {
        var eU, OU, pU, TU;
        const {
          client: wU
        } = this.deps;
        if (!this.playback) {
          if (!wU.setPlayback(!0)) throw new Error(nU.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const qU = this.epoch;
        let uU;
        try {
          var AU;
          uU = await wU.open(UU, (() => (0, FU.d)(UU, jU)), null !== (AU = jU.followEntityId) && void 0 !== AU ? AU : null)
        } finally {
          this.loadingOpens--
        }
        if (qU !== this.epoch && "reloading" !== uU) throw new Error(nU.c.coreStopped.text);
        if ("opening" !== uU) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const UU = function(UU) {
            switch (UU) {
              case "reloading":
                return null;
              case "stopped":
              case KU.pd.ModuleTrap:
                return nU.c.coreStopped;
              case KU.pd.ModuleLoad:
                return nU.c.viewerLoadFailed;
              case KU.pd.TooLarge:
                return nU.c.cantOpen
            }
          }(uU);
          if (null === UU) return;
          throw new Error(UU.text)
        }
        return this.rejectSave(new Error(nU.c.saveClosed.text)), this.fileName = null !== (eU = null !== (OU = jU.fileName) && void 0 !== OU ? OU : null === (pU = jU.fileHandle) || void 0 === pU ? void 0 : pU.name) && void 0 !== eU ? eU : null, this.fileHandle = null !== (TU = jU.fileHandle) && void 0 !== TU ? TU : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((UU, jU) => {
          this.pendingOpen = {
            resolve: UU,
            reject: jU
          }
        }))
      }
      play() {
        this.holds.has("XA") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("XA")
      }
      seek(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eU = this.lastView;
        null !== eU && (jU || UU < eU.yu) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(UU, jU)
      }
      setSpeed(UU) {
        this.deps.client.setSpeed(UU)
      }
      setCameraMode(UU) {
        this.deps.client.setCameraMode(UU)
      }
      cycleCameraMode() {
        const UU = this.lastView;
        null !== UU && UU.state !== KU.vd.None && this.setCameraMode(TU.b[(TU.b.indexOf(UU.cameraMode) + 1) % TU.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(UU) {
        this.edited(this.deps.client.setKeyframe(UU))
      }
      moveKeyframe(UU, jU) {
        this.edited(this.deps.client.moveKeyframe(UU, jU))
      }
      deleteKeyframes(UU, jU) {
        this.edited(this.deps.client.deleteKeyframes(UU, jU))
      }
      setMark(UU) {
        this.edited(this.deps.client.setMark(UU))
      }
      crop(UU, jU) {
        return !(jU <= UU) && (null !== this.pendingSave ? (this.deps.notify(nU.c.saveBusy), !1) : !!this.deps.client.crop(UU, jU) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(nU.c.saveBusy.text)) : new Promise(((UU, jU) => {
          const eU = {
            resolve: UU,
            reject: jU
          };
          this.pendingSave = eU, this.editsAtSave = this.edits, this.deps.client.save((0, TU.e)()).then((UU => {
            this.pendingSave === eU && this.saveStarted(UU)
          }), (UU => {
            this.pendingSave === eU && this.rejectSave(UU instanceof Error ? UU : new Error(String(UU)))
          }))
        }))
      }
      saveStarted(UU) {
        switch (UU) {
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
      markSaved(UU, jU) {
        var eU, nU;
        this.fileHandle = UU, this.fileName = null !== (eU = null !== (nU = null === UU || void 0 === UU ? void 0 : UU.name) && void 0 !== nU ? nU : jU) && void 0 !== eU ? eU : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(nU.c.coreStopped.text)), this.rejectSave(new Error(nU.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var UU, jU, eU;
        const nU = this.deps.client.view(),
          FU = nU !== this.lastView;
        this.lastView = nU, this.opening && null !== nU && nU.state !== KU.vd.None && nU.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, pU.g)()), this.cropAsked ? (this.cropAsked = !1, null !== nU && nU.state === KU.vd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== nU && nU.state !== KU.vd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const OU = 0 === this.settleFrames && 0 === (null !== (UU = null === (jU = (eU = this.deps).meshPending) || void 0 === jU ? void 0 : jU.call(eU)) && void 0 !== UU ? UU : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && OU && this.release("opening"), this.holds.has("seek") && OU && this.release("seek"), this.holds.has("crop") && !this.cropRunning && OU && this.release("crop");
        const TU = this.now();
        for (const [pU, KU] of this.holds) !qU.has(pU) && TU - KU >= wU && this.release(pU);
        this.saveRefused && !this.cropping && this.saveFailed(!1), FU && this.deps.onChange()
      }
      cropped() {
        (0, pU.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(UU) {
        switch (UU.reason) {
          case KU.pd.TooLarge:
            break;
          case KU.pd.Open:
          case KU.pd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const jU = (0, OU.f)(UU.version) ? nU.c.replayTooOld : nU.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(jU), this.settleOpen(new Error(jU.text));
            break
          }
          case KU.pd.Crop:
            if (UU.code === KU.md.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(nU.c.cropFailed);
            break;
          case KU.pd.ModuleTrap:
          case KU.pd.ModuleLoad:
          case KU.pd.Port:
            this.moduleEnded(UU.reason === KU.pd.ModuleTrap ? nU.c.coreStopped : nU.c.cantOpen);
            break;
          case KU.pd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${UU.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(UU) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(UU), this.settleOpen(new Error(UU.text))
      }
      saveDone(UU) {
        const jU = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === jU || void 0 === jU || jU.resolve(UU)
      }
      saveFailed(UU) {
        this.rejectSave(new Error(UU ? nU.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(UU) {
        UU && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(nU.c.cropBusy.text)) : this.deps.notify(nU.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(UU) {
        const jU = this.pendingOpen;
        this.pendingOpen = null, null === UU ? null === jU || void 0 === jU || jU.resolve() : null === jU || void 0 === jU || jU.reject(UU)
      }
      rejectSave(UU) {
        const jU = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === jU || void 0 === jU || jU.reject(UU)
      }
      hold(UU) {
        const jU = 0 === this.holds.size;
        this.holds.set(UU, this.now()), jU && this.deps.setHoldDraws(!0)
      }
      release(UU) {
        this.holds.delete(UU) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  66218: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      MESH_TAIL_MS: () => iU,
      PLAY_START_TIMEOUT_MS: () => VU,
      startWasmReplayVideoExport: () => QU
    });
    var nU = eU(2440),
      FU = eU(1853),
      OU = eU(70),
      pU = eU(1406),
      KU = eU.n(pU),
      TU = eU(1979),
      wU = eU(1662),
      qU = eU(113);
    const uU = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      AU = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function lU(UU) {
      return "webm" === UU ? uU : AU
    }

    function JU(UU) {
      for (const jU of UU)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(jU)) return jU;
      return null
    }

    function WU(UU) {
      return null !== JU(lU(UU))
    }
    var aU = eU(1621),
      zU = eU(1435);
    const fU = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function tU() {
      return WU("webm") ? "webm" : WU("mp4") ? "mp4" : "webm"
    }

    function HU(UU) {
      let {
        cards: jU
      } = UU;
      return (0, zU.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: jU.map((UU => (0, zU.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, zU.jsx)(aU.c, {
            level: 2,
            className: KU()("ReplayVideoExportOptionCard", {
              Selected: UU.selected,
              Disabled: UU.disabled
            }),
            onClick: () => {
              UU.disabled || UU.onSelect()
            },
            children: (0, zU.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, zU.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: UU.label
              }), (0, zU.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: UU.description
              })]
            })
          }), UU.disabled && UU.disabledReason && (0, zU.jsx)(aU.c, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: UU.disabledReason
          })]
        }, UU.id)))
      })
    }
    const DU = (0, OU.memo)((function(UU) {
      let {
        hasPlaybackMark: jU,
        canIncludeUi: eU,
        includeUiDisabledReason: nU,
        selectionRef: FU,
        closePopup: pU
      } = UU;
      const KU = WU("webm") || WU("mp4"),
        [uU, AU] = (0, OU.useState)(tU),
        [lU, JU] = (0, OU.useState)(eU),
        aU = KU && WU(uU);
      if (!KU) {
        const UU = (0, qU.isMobile)() ? "screen recording" : "OBS";
        return (0, zU.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, zU.jsx)(wU.c, {
            children: "Can't export video"
          }), (0, zU.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${UU}.`
          }), (0, zU.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, zU.jsx)(TU.T, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                FU.options = null, pU()
              },
              children: "Close"
            })
          })]
        })
      }
      const DU = jU ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        RU = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !lU,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            JU(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: lU,
          disabled: !eU,
          disabledReason: nU,
          onSelect: () => {
            JU(!0)
          }
        }],
        LU = fU.map((UU => {
          const jU = WU(UU.id);
          return {
            id: UU.id,
            label: UU.label,
            description: UU.description,
            selected: uU === UU.id,
            disabled: !jU,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              AU(UU.id)
            }
          }
        }));
      return (0, zU.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, zU.jsx)(wU.c, {
          children: "Export video?"
        }), (0, zU.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: DU
        }), (0, zU.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, zU.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, zU.jsx)(HU, {
            cards: RU
          })]
        }), (0, zU.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, zU.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, zU.jsx)(HU, {
            cards: LU
          })]
        }), (0, zU.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, zU.jsx)(TU.o, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !aU,
            onClick: () => {
              FU.options = {
                format: uU,
                includeUi: eU && lU
              }, pU()
            },
            children: "Export"
          }), (0, zU.jsx)(TU.T, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              FU.options = null, pU()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var RU = eU(39361),
      LU = eU(13204),
      SU = eU(8051),
      cU = eU(7391),
      NU = eU(7383);
    let XU = null;

    function oU() {
      return function() {
        const UU = (0, NU.c)();
        for (const {
            group: jU,
            dataAttr: eU
          }
          of cU.h)
          if (eU && UU[jU]) return !0;
        return !1
      }() ? function() {
        var UU;
        return "function" === typeof(null === (UU = navigator.mediaDevices) || void 0 === UU ? void 0 : UU.getDisplayMedia)
      }() ? {
        canIncludeUi: !0,
        includeUiDisabledReason: null
      } : {
        canIncludeUi: !1,
        includeUiDisabledReason: "Not supported on this device"
      } : {
        canIncludeUi: !1,
        includeUiDisabledReason: "No UI to include"
      }
    }
    async function EU(UU, jU, eU) {
      return UU ? async function() {
        const UU = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const jU of UU.getAudioTracks()) jU.stop(), UU.removeTrack(jU);
        return UU
      }(): jU().captureStream(Math.max(1, Math.round(eU)))
    }
    var BU = eU(44271);
    let ZU = !1;

    function rU(UU) {
      UU.holdInput(!1), (0, BU.g)(!1)
    }
    async function YU(UU) {
      var jU, eU;
      if ((0, BU.e)() || ZU) return;
      const OU = UU();
      if (!OU) return;
      if (!(0, RU.g)()) return void FU.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: LU.c.appCantSave.text,
        confirmText: "OK"
      });
      ZU = !0;
      let pU = null;
      const KU = OU.playbackMarkInTick,
        {
          canIncludeUi: TU,
          includeUiDisabledReason: wU
        } = oU();
      try {
        pU = await async function(UU) {
          let {
            hasPlaybackMark: jU,
            canIncludeUi: eU,
            includeUiDisabledReason: nU
          } = UU;
          const OU = {
              options: null
            },
            pU = FU.NotificationProvider.showCustomPopup({
              body: UU => (0, zU.jsx)(DU, {
                hasPlaybackMark: jU,
                canIncludeUi: eU,
                includeUiDisabledReason: nU,
                selectionRef: OU,
                closePopup: UU
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await pU.getResult() ? null : OU.options
        }({
          hasPlaybackMark: null !== KU,
          canIncludeUi: TU,
          includeUiDisabledReason: wU
        })
      } finally {
        ZU = !1
      }
      if (!pU) return;
      const qU = null !== (jU = null === (eU = OU.startFailure) || void 0 === eU ? void 0 : eU.call(OU)) && void 0 !== jU ? jU : null;
      if (null !== qU) return void FU.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: qU
      });
      if (! function(UU) {
          return !(0, BU.e)() && ((0, BU.g)(!0), UU.holdInput(!0), !0)
        }(OU)) return;
      let uU = null;
      try {
        uU = await EU(pU.includeUi, (() => OU.canvas()), OU.uA)
      } catch (NU) {
        return console.error("Failed to create video stream for export", NU), rU(OU), void FU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: NU instanceof Error ? NU.message : "Could not start capture."
        })
      }
      let AU = null;
      const WU = [];
      let aU = null,
        fU = null;
      try {
        var tU, HU, cU;
        AU = OU.playbackSpeed(), OU.closeViewer(), OU.setPlaybackSpeed(1), OU.pause(), OU.seekToTick(null !== KU && void 0 !== KU ? KU : 0);
        const UU = await async function() {
          const UU = SU.Howler.masterGain;
          if (!SU.Howler.ctx || !UU) return null;
          await SU.Howler.ctx.resume();
          const jU = SU.Howler.ctx.createMediaStreamDestination();
          UU.connect(jU), XU = jU;
          const [eU] = jU.stream.getAudioTracks();
          return null !== eU && void 0 !== eU ? eU : null
        }();
        fU = new MediaStream;
        for (const nU of uU.getVideoTracks()) fU.addTrack(nU);
        UU && fU.addTrack(UU);
        const jU = function(UU) {
          const jU = JU(lU(UU));
          if (!jU) throw new Error(`No MediaRecorder mime type available for ${UU}`);
          return jU
        }(pU.format);
        aU = new MediaRecorder(fU, {
          mimeType: jU,
          videoBitsPerSecond: 8e6
        }), aU.ondataavailable = UU => {
          UU.data.size > 0 && WU.push(UU.data)
        };
        const eU = new Promise((UU => {
          aU.onstop = () => {
            UU()
          }
        }));
        await (null === (tU = OU.seekSettled) || void 0 === tU ? void 0 : tU.call(OU));
        const [TU] = uU.getVideoTracks();
        aU.start(250), OU.play();
        const wU = await
        function(UU, jU, eU) {
          return new Promise((nU => {
            let FU = !1;
            const OU = UU => {
                FU || (FU = !0, KU(), jU.removeEventListener("ended", pU), nU(UU))
              },
              pU = () => {
                OU("captureLost")
              },
              KU = UU.watchPlayback((() => {
                UU.isPlaying() || OU("completed")
              }));
            jU.addEventListener("ended", pU), eU.onerror = () => {
              OU("recorderError")
            }, "ended" !== jU.readyState ? UU.isPlaying() || OU("completed") : OU("captureLost")
          }))
        }(OU, TU, aU);
        if (OU.pause(), "inactive" !== aU.state && aU.stop(), await eU, "captureLost" === wU) return void FU.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === wU) return void FU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const qU = null !== (HU = null === (cU = OU.playbackFailure) || void 0 === cU ? void 0 : cU.call(OU)) && void 0 !== HU ? HU : null;
        if (null !== qU) return void FU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${qU} Nothing was saved.`
        });
        const zU = new Blob(WU, {
          type: jU
        });
        zU.size > 0 ? (0, nU.e)(zU, function(UU, jU) {
          const eU = function(UU) {
            return "mp4" === UU ? "mp4" : "webm"
          }(jU);
          if (UU) return `${UU.replace(/\.bloxdreplay$/i,"")}.${eU}`;
          return `bloxd-replay-${Date.now()}.${eU}`
        }(OU.fileName(), pU.format)) : FU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (NU) {
        console.error("Replay video export failed", NU), FU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: NU instanceof Error ? NU.message : "Something went wrong while exporting."
        })
      } finally {
        if (aU && "inactive" !== aU.state) try {
          aU.stop()
        } catch (NU) {
          console.error("Failed to stop MediaRecorder", NU)
        }! function() {
          const UU = SU.Howler.masterGain;
          if (XU && UU) {
            try {
              UU.disconnect(XU)
            } catch (NU) {
              console.error("Failed to disconnect Howler export tee", NU)
            }
            XU = null
          } else XU = null
        }();
        for (const UU of uU.getTracks()) UU.stop();
        if (fU)
          for (const UU of fU.getTracks()) UU.stop();
        null !== AU && OU.setPlaybackSpeed(AU), OU.pause(), rU(OU), OU.reopenViewer()
      }
    }
    var IU = eU(66227),
      GU = eU(7964),
      hU = eU(4313);
    const VU = IU.HOLD_TIMEOUT_MS + 5e3,
      yU = 50,
      iU = 200;

    function gU(UU) {
      var jU;
      return (null === (jU = UU.view) || void 0 === jU ? void 0 : jU.state) === GU.vd.Cropping || UU.held.includes("crop")
    }

    function QU(UU) {
      return YU((() => function(UU) {
        var jU, eU, nU, FU, OU, pU;
        const KU = UU.viewer(),
          TU = null !== (jU = null === KU || void 0 === KU ? void 0 : KU.view) && void 0 !== jU ? jU : null,
          wU = UU.canvas();
        if (!KU || !TU || TU.state === GU.vd.None || 0 === TU.totalTicks || !wU || gU(KU)) return null;
        const qU = null !== (eU = UU.now) && void 0 !== eU ? eU : () => performance.now(),
          uU = KU.id,
          AU = () => {
            const jU = UU.viewer();
            return jU === KU && jU.id === uU && jU.isOpen ? jU : null
          },
          lU = Math.min(null !== (nU = null === (FU = TU.mark) || void 0 === FU ? void 0 : FU.outTick) && void 0 !== nU ? nU : 1 / 0, TU.totalTicks - 1);
        let JU = null,
          WU = !1;
        const aU = () => {
          var UU, jU;
          return (null === (UU = AU()) || void 0 === UU || null === (jU = UU.view) || void 0 === jU ? void 0 : jU.state) === GU.vd.Playing
        };
        return {
          uA: GU.Nd,
          playbackMarkInTick: null !== (OU = null === (pU = TU.mark) || void 0 === pU ? void 0 : pU.inTick) && void 0 !== OU ? OU : null,
          startFailure: () => {
            const UU = AU();
            return null === UU ? "Another replay opened. Export it again from there." : gU(UU) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var UU, jU;
            return null !== (UU = null === (jU = AU()) || void 0 === jU ? void 0 : jU.fileName) && void 0 !== UU ? UU : null
          },
          playbackSpeed: () => {
            var UU, jU, eU;
            return null !== (UU = null === (jU = AU()) || void 0 === jU || null === (eU = jU.view) || void 0 === eU ? void 0 : eU.speed) && void 0 !== UU ? UU : 1
          },
          setPlaybackSpeed: UU => {
            var jU;
            null === (jU = AU()) || void 0 === jU || jU.setSpeed(UU)
          },
          play: () => {
            var UU;
            WU = !1, JU = qU(), null === (UU = AU()) || void 0 === UU || UU.play()
          },
          pause: () => {
            var UU;
            null === (UU = AU()) || void 0 === UU || UU.pause()
          },
          seekToTick: UU => {
            var jU;
            null === (jU = AU()) || void 0 === jU || jU.seek(UU, !0)
          },
          seekSettled: () => new Promise((UU => {
            const jU = setInterval((() => {
              const eU = AU();
              null === eU ? (clearInterval(jU), UU()) : eU.held.includes("seek") || (clearInterval(jU), setTimeout(UU, iU))
            }), yU)
          })),
          isPlaying: () => {
            var UU, jU, eU;
            return null !== JU && null !== AU() && (!!aU() || !WU && (null !== (UU = null === (jU = AU()) || void 0 === jU || null === (eU = jU.view) || void 0 === eU ? void 0 : eU.yu) && void 0 !== UU ? UU : 0) < lU && qU() - JU < VU)
          },
          watchPlayback: jU => {
            const eU = UU.watchViewer((() => {
                WU ||= null !== JU && aU(), jU()
              })),
              nU = setTimeout(jU, VU + 1);
            return () => {
              clearTimeout(nU), eU()
            }
          },
          playbackFailure: () => {
            var UU, jU;
            const eU = AU();
            return null === eU ? "The replay closed before the video finished." : (null !== (UU = null === (jU = eU.view) || void 0 === jU ? void 0 : jU.yu) && void 0 !== UU ? UU : 0) >= lU ? null : WU ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => wU,
          closeViewer: () => {
            UU.requestViewer("close")
          },
          reopenViewer: () => {
            UU.requestViewer("open")
          },
          holdInput: hU.g
        }
      }(UU)))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);