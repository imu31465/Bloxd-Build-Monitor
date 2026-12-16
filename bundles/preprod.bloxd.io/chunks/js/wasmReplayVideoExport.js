export const id = 96;
export const ids = [88, 96, 132];
export const modules = {
  38988: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      i: () => EI,
      l: () => wI,
      n: () => MI,
      o: () => gI
    });
    var pI = iI(114),
      rI = iI(2428);
    const mI = ".bloxdreplay",
      EI = "application/octet-stream";

    function gI() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${mI}`
    }

    function wI() {
      return !(0, pI.isMobileApp)()
    }

    function MI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gI();
      return (0, rI.e)(new Blob([II], {
        type: EI
      }), JI), JI
    }
  },
  42767: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      e: () => kI
    });
    var pI = iI(784),
      rI = iI(32),
      mI = iI(12644);
    const EI = "replayFileKeptForReload",
      gI = "replayFileKeptForReloadAt",
      wI = "replayFileKeptForReloadTab",
      MI = 3e5,
      uI = 5e3;
    async function xI(II, JI) {
      const iI = Date.now(),
        mI = {
          at: iI,
          bytes: II,
          source: JI
        },
        MI = await Promise.race([(async () => await rI.d.setItem(gI, iI) && rI.d.setItem(EI, mI))(), (0, pI.L)(uI).then((() => !1))]);
      MI || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const xI = {
        at: iI,
        Px: MI
      };
      rI.k.setItem(wI, xI)
    }
    async function kI() {
      var II;
      const JI = rI.k.getItem(wI);
      null !== JI && rI.k.removeItem(wI);
      const iI = Date.now(),
        pI = await rI.d.getItem(gI),
        uI = null !== JI && iI - JI.at <= MI,
        xI = null !== JI && pI === JI.at;
      let kI = null;
      if (null !== pI && (xI || ("number" !== typeof pI || iI - pI > MI)) && (kI = uI && xI && JI.Px ? await rI.d.getItem(EI) : null, await Promise.all([rI.d.removeItem(gI), rI.d.removeItem(EI)])), !uI) return null;
      if ((null === (II = kI) || void 0 === II ? void 0 : II.at) !== JI.at) throw new Error(mI.b.replayNotKept.text);
      return {
        bytes: kI.bytes,
        source: kI.source
      }
    }
  },
  42762: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      d: () => mI,
      e: () => rI
    });
    const pI = [9];

    function rI(II) {
      return pI.includes(II)
    }

    function mI(II) {
      return null !== II && II >= 3 && II < pI[0]
    }
  },
  12644: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      f: () => MI,
      i: () => uI,
      m: () => wI
    });
    var pI = iI(19);
    const rI = 1500,
      mI = 1e3,
      EI = {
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
      gI = new Set(Object.values(EI).filter((II => "Error" === II.type)).map((II => II.text)));

    function wI(II) {
      return II instanceof Error && gI.has(II.message) ? II.message : void 0
    }

    function MI(II) {
      pI.p.Mx("hideBottomMessage", II.text)
    }

    function uI(II) {
      var JI;
      const iI = null !== (JI = II.timeoutMs) && void 0 !== JI ? JI : "Error" === II.type ? rI : mI;
      pI.p.Mx("showBottomMessage", {
        message: II.text,
        timeoutLength: iI,
        type: II.type
      })
    }
  },
  7927: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      Howl: () => rI.Howl,
      Howler: () => rI.Howler,
      howlerOutput: () => wI,
      howlerResumed: () => yI,
      musicOutput: () => hI,
      readyAudioContext: () => nI,
      resumeHowler: () => KI,
      whenAudioOutput: () => LI
    });
    var pI, rI = iI(7931),
      mI = iI(6468),
      EI = iI(7280);
    const gI = rI.Howler,
      wI = gI;

    function MI() {
      var II, JI;
      if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, EI.k)()) return;
      const iI = navigator.audioSession;
      let pI;
      "auto" === (null === iI || void 0 === iI ? void 0 : iI.type) && (iI.type = "ambient");
      try {
        pI = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const rI = pI.createGain();
      rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
    }
    gI._mobileUnloaded = !0;
    const uI = gI.volume.bind(rI.Howler);
    gI.volume = function() {
      return MI(), uI(...arguments)
    };
    const xI = gI.mute.bind(rI.Howler);
    gI.mute = II => (MI(), xI(II));
    const kI = rI.Howl.prototype,
      eI = kI.init;
    kI.init = function(II) {
      return MI(), eI.call(this, II)
    };
    let PI = [];
    const DI = gI._setup;

    function LI(II) {
      gI.ctx && gI.masterGain ? II() : PI.push(II)
    }

    function XI() {
      for (; gI._html5AudioPool.length < gI.html5PoolSize;) {
        const II = new Audio;
        II._unlocked = !0, gI._releaseHtml5Audio(II)
      }
      for (const JI of gI._howls)
        if (!JI._webAudio)
          for (const iI of JI._getSoundIds()) {
            var II;
            const pI = null === (II = JI._soundById(iI)) || void 0 === II ? void 0 : II._node;
            pI && !pI._unlocked && (pI._unlocked = !0, pI.load())
          }
    }
    gI._setup = function() {
      if (null === DI || void 0 === DI || DI.call(this), gI.ctx && gI.masterGain && PI.length > 0) {
        const JI = PI;
        PI = [];
        for (const iI of JI) try {
          iI()
        } catch (II) {
          console.error("Audio output waiter failed", II)
        }
      }
    }, (0, EI.k)() && (gI._unlockAudio = () => {
      const II = gI.ctx;
      if (gI._audioUnlocked || !II) return;
      gI.autoUnlock = !1;
      const JI = II.createBuffer(1, 1, 22050);
      gI._scratchBuffer = JI;
      const iI = new AbortController;
      let pI = "afterPaint";
      const rI = () => {
          var pI;
          if (gI._audioUnlocked) return;
          null === (pI = gI._autoResume) || void 0 === pI || pI.call(gI);
          const rI = II.createBufferSource();
          rI.buffer = JI, rI.connect(II.destination), rI.start(0), II.resume().catch((() => {})), rI.onended = () => {
            rI.disconnect(0), gI._audioUnlocked = !0, iI.abort();
            for (const II of gI._howls) II._emit("unlock")
          }
        },
        wI = () => {
          XI(), rI()
        },
        MI = JI => {
          if (XI(), "inTap" === pI) {
            if ("running" === II.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), rI()
          } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
            pI = "inTap", rI()
          })))
        };
      for (const mI of ["touchstart", "touchend"]) document.addEventListener(mI, wI, {
        capture: !0,
        signal: iI.signal
      });
      for (const mI of EI.c) document.addEventListener(mI, MI, {
        capture: !0,
        signal: iI.signal
      })
    });
    let HI = 0;
    const qI = null === (pI = gI._autoSuspend) || void 0 === pI ? void 0 : pI.bind(rI.Howler);

    function hI() {
      nI();
      const {
        ctx: II,
        masterGain: JI
      } = gI;
      return II && JI ? {
        ctx: II,
        destination: JI,
        holdAwake: II => {
          var JI, iI;
          (HI += II ? 1 : -1, II) ? null === (JI = gI._autoResume) || void 0 === JI || JI.call(gI): null === (iI = gI._autoSuspend) || void 0 === iI || iI.call(gI)
        },
        sleep: () => {
          var JI;
          if (HI > 0 || "suspending" === gI.state || "running" !== II.state) return;
          ZI(), null === (JI = gI._autoSuspend) || void 0 === JI || JI.call(gI);
          const iI = gI._suspendTimer;
          if (null === iI || void 0 === iI) return;
          clearTimeout(iI), gI._suspendTimer = null, gI.state = "suspending";
          const pI = () => {
            var II, JI;
            (gI.state = "suspended", gI._resumeAfterSuspend) && (delete gI._resumeAfterSuspend, null === (II = gI._autoResume) || void 0 === II || II.call(gI), null === (JI = gI._autoSuspend) || void 0 === JI || JI.call(gI))
          };
          II.suspend().then(pI, pI)
        },
        wake: KI
      } : null
    }

    function ZI() {
      gI._suspendTimer && (clearTimeout(gI._suspendTimer), gI._suspendTimer = null)
    }

    function KI() {
      const II = gI.ctx;
      if (II && "running" !== II.state) {
        if ("suspending" === gI.state) return gI._resumeAfterSuspend = !0, void II.resume().catch((() => {}));
        ZI(), II.resume().then(cI, (() => {}))
      }
    }

    function yI() {
      "suspending" !== gI.state ? cI() : gI._resumeAfterSuspend = !0
    }

    function cI() {
      var II;
      gI.state = "running";
      for (const JI of gI._howls) JI._emit("resume");
      null === (II = gI._autoSuspend) || void 0 === II || II.call(gI)
    }

    function nI() {
      var II;
      (gI.volume(), gI.ctx && gI.autoUnlock) && (null === (II = gI._unlockAudio) || void 0 === II || II.call(gI))
    }
    qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
      console.error("Button click sound failed to load", II)
    }))
  },
  56024: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      h: () => rI
    });
    const pI = ["recording", "freecam", "keyframe"];

    function rI() {
      const II = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(II[1]) << 32n | BigInt(II[0])
    }
  },
  66616: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      HOLD_TIMEOUT_MS: () => MI,
      ReplayViewer: () => xI
    });
    var pI = iI(12644),
      rI = iI(42767),
      mI = iI(42762),
      EI = iI(7295),
      gI = iI(7856),
      wI = iI(56024);
    const MI = 1e4,
      uI = new Set(["jk"]);
    class xI {
      constructor(II) {
        var JI;
        this.deps = II, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (JI = II.now) && void 0 !== JI ? JI : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== gI.vd.None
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
        return this.cropping ? pI.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(II, JI) {
        var iI, mI, EI, wI;
        const {
          client: MI
        } = this.deps;
        if (!this.playback) {
          if (!MI.setPlayback(!0)) throw new Error(pI.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const uI = this.epoch;
        let xI;
        try {
          var kI;
          xI = await MI.open(II, (() => (0, rI.c)(II, JI)), null !== (kI = JI.followEntityId) && void 0 !== kI ? kI : null)
        } finally {
          this.loadingOpens--
        }
        if (uI !== this.epoch && "reloading" !== xI) throw new Error(pI.b.coreStopped.text);
        if ("opening" !== xI) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const II = function(II) {
            switch (II) {
              case "reloading":
                return null;
              case "stopped":
              case gI.md.ModuleTrap:
                return pI.b.coreStopped;
              case gI.md.ModuleLoad:
                return pI.b.viewerLoadFailed;
              case gI.md.TooLarge:
                return pI.b.cantOpen
            }
          }(xI);
          if (null === II) return;
          throw new Error(II.text)
        }
        return this.rejectSave(new Error(pI.b.saveClosed.text)), this.fileName = null !== (iI = null !== (mI = JI.fileName) && void 0 !== mI ? mI : null === (EI = JI.fileHandle) || void 0 === EI ? void 0 : EI.name) && void 0 !== iI ? iI : null, this.fileHandle = null !== (wI = JI.fileHandle) && void 0 !== wI ? wI : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((II, JI) => {
          this.pendingOpen = {
            resolve: II,
            reject: JI
          }
        }))
      }
      play() {
        this.holds.has("jk") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("jk")
      }
      seek(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iI = this.lastView;
        null !== iI && (JI || II < iI.Tx) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(II, JI)
      }
      setSpeed(II) {
        this.deps.client.setSpeed(II)
      }
      setCameraMode(II) {
        this.deps.client.setCameraMode(II)
      }
      cycleCameraMode() {
        const II = this.lastView;
        null !== II && II.state !== gI.vd.None && this.setCameraMode(wI.d[(wI.d.indexOf(II.cameraMode) + 1) % wI.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(II) {
        this.edited(this.deps.client.setKeyframe(II))
      }
      moveKeyframe(II, JI) {
        this.edited(this.deps.client.moveKeyframe(II, JI))
      }
      deleteKeyframes(II, JI) {
        this.edited(this.deps.client.deleteKeyframes(II, JI))
      }
      setMark(II) {
        this.edited(this.deps.client.setMark(II))
      }
      crop(II, JI) {
        return !(JI <= II) && (null !== this.pendingSave ? (this.deps.notify(pI.b.saveBusy), !1) : !!this.deps.client.crop(II, JI) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(pI.b.saveBusy.text)) : new Promise(((II, JI) => {
          const iI = {
            resolve: II,
            reject: JI
          };
          this.pendingSave = iI, this.editsAtSave = this.edits, this.deps.client.save((0, wI.h)()).then((II => {
            this.pendingSave === iI && this.saveStarted(II)
          }), (II => {
            this.pendingSave === iI && this.rejectSave(II instanceof Error ? II : new Error(String(II)))
          }))
        }))
      }
      saveStarted(II) {
        switch (II) {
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
      markSaved(II, JI) {
        var iI, pI;
        this.fileHandle = II, this.fileName = null !== (iI = null !== (pI = null === II || void 0 === II ? void 0 : II.name) && void 0 !== pI ? pI : JI) && void 0 !== iI ? iI : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(pI.b.coreStopped.text)), this.rejectSave(new Error(pI.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var II, JI, iI;
        const pI = this.deps.client.view(),
          rI = pI !== this.lastView;
        this.lastView = pI, this.opening && null !== pI && pI.state !== gI.vd.None && pI.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, EI.f)()), this.cropAsked ? (this.cropAsked = !1, null !== pI && pI.state === gI.vd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== pI && pI.state !== gI.vd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const mI = 0 === this.settleFrames && 0 === (null !== (II = null === (JI = (iI = this.deps).meshPending) || void 0 === JI ? void 0 : JI.call(iI)) && void 0 !== II ? II : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && mI && this.release("opening"), this.holds.has("seek") && mI && this.release("seek"), this.holds.has("crop") && !this.cropRunning && mI && this.release("crop");
        const wI = this.now();
        for (const [EI, gI] of this.holds) !uI.has(EI) && wI - gI >= MI && this.release(EI);
        this.saveRefused && !this.cropping && this.saveFailed(!1), rI && this.deps.onChange()
      }
      cropped() {
        (0, EI.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(II) {
        switch (II.reason) {
          case gI.md.TooLarge:
            break;
          case gI.md.Open:
          case gI.md.NothingStaged: {
            this.opening = !1, this.release("opening");
            const JI = (0, mI.d)(II.version) ? pI.b.replayTooOld : pI.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(JI), this.settleOpen(new Error(JI.text));
            break
          }
          case gI.md.Crop:
            if (II.code === gI.kd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(pI.b.cropFailed);
            break;
          case gI.md.ModuleTrap:
          case gI.md.ModuleLoad:
          case gI.md.Port:
            this.moduleEnded(II.reason === gI.md.ModuleTrap ? pI.b.coreStopped : pI.b.cantOpen);
            break;
          case gI.md.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${II.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(II) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(II), this.settleOpen(new Error(II.text))
      }
      saveDone(II) {
        const JI = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === JI || void 0 === JI || JI.resolve(II)
      }
      saveFailed(II) {
        this.rejectSave(new Error(II ? pI.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(II) {
        II && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(pI.b.cropBusy.text)) : this.deps.notify(pI.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(II) {
        const JI = this.pendingOpen;
        this.pendingOpen = null, null === II ? null === JI || void 0 === JI || JI.resolve() : null === JI || void 0 === JI || JI.reject(II)
      }
      rejectSave(II) {
        const JI = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === JI || void 0 === JI || JI.reject(II)
      }
      hold(II) {
        const JI = 0 === this.holds.size;
        this.holds.set(II, this.now()), JI && this.deps.setHoldDraws(!0)
      }
      release(II) {
        this.holds.delete(II) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  66608: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      MESH_TAIL_MS: () => SI,
      PLAY_START_TIMEOUT_MS: () => sI,
      startWasmReplayVideoExport: () => dI
    });
    var pI = iI(2428),
      rI = iI(1857),
      mI = iI(66),
      EI = iI(1427),
      gI = iI.n(EI),
      wI = iI(2008),
      MI = iI(1674),
      uI = iI(114);
    const xI = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      kI = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function eI(II) {
      return "webm" === II ? xI : kI
    }

    function PI(II) {
      for (const JI of II)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(JI)) return JI;
      return null
    }

    function DI(II) {
      return null !== PI(eI(II))
    }
    var LI = iI(1639),
      XI = iI(1453);
    const HI = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function qI() {
      return DI("webm") ? "webm" : DI("mp4") ? "mp4" : "webm"
    }

    function hI(II) {
      let {
        cards: JI
      } = II;
      return (0, XI.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: JI.map((II => (0, XI.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, XI.jsx)(LI.d, {
            level: 2,
            className: gI()("ReplayVideoExportOptionCard", {
              Selected: II.selected,
              Disabled: II.disabled
            }),
            onClick: () => {
              II.disabled || II.onSelect()
            },
            children: (0, XI.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, XI.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: II.label
              }), (0, XI.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: II.description
              })]
            })
          }), II.disabled && II.disabledReason && (0, XI.jsx)(LI.d, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: II.disabledReason
          })]
        }, II.id)))
      })
    }
    const ZI = (0, mI.memo)((function(II) {
      let {
        hasPlaybackMark: JI,
        canIncludeUi: iI,
        includeUiDisabledReason: pI,
        selectionRef: rI,
        closePopup: EI
      } = II;
      const gI = DI("webm") || DI("mp4"),
        [xI, kI] = (0, mI.useState)(qI),
        [eI, PI] = (0, mI.useState)(iI),
        LI = gI && DI(xI);
      if (!gI) {
        const II = (0, uI.isMobile)() ? "screen recording" : "OBS";
        return (0, XI.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, XI.jsx)(MI.b, {
            children: "Can't export video"
          }), (0, XI.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${II}.`
          }), (0, XI.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, XI.jsx)(wI.Q, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                rI.options = null, EI()
              },
              children: "Close"
            })
          })]
        })
      }
      const ZI = JI ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        KI = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !eI,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            PI(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: eI,
          disabled: !iI,
          disabledReason: pI,
          onSelect: () => {
            PI(!0)
          }
        }],
        yI = HI.map((II => {
          const JI = DI(II.id);
          return {
            id: II.id,
            label: II.label,
            description: II.description,
            selected: xI === II.id,
            disabled: !JI,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              kI(II.id)
            }
          }
        }));
      return (0, XI.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, XI.jsx)(MI.b, {
          children: "Export video?"
        }), (0, XI.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: ZI
        }), (0, XI.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, XI.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, XI.jsx)(hI, {
            cards: KI
          })]
        }), (0, XI.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, XI.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, XI.jsx)(hI, {
            cards: yI
          })]
        }), (0, XI.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, XI.jsx)(wI.p, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !LI,
            onClick: () => {
              rI.options = {
                format: xI,
                includeUi: iI && eI
              }, EI()
            },
            children: "Export"
          }), (0, XI.jsx)(wI.Q, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              rI.options = null, EI()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var KI = iI(38988),
      yI = iI(12644),
      cI = iI(7927),
      nI = iI(7300),
      CI = iI(7295);
    let FI = null;

    function NI() {
      return function() {
        const II = (0, CI.e)();
        for (const {
            group: JI,
            dataAttr: iI
          }
          of nI.g)
          if (iI && II[JI]) return !0;
        return !1
      }() ? function() {
        var II;
        return "function" === typeof(null === (II = navigator.mediaDevices) || void 0 === II ? void 0 : II.getDisplayMedia)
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
    async function AI(II, JI, iI) {
      return II ? async function() {
        const II = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const JI of II.getAudioTracks()) JI.stop(), II.removeTrack(JI);
        return II
      }(): JI().captureStream(Math.max(1, Math.round(iI)))
    }
    var VI = iI(44341);
    let bI = !1;

    function WI(II) {
      II.holdInput(!1), (0, VI.f)(!1)
    }
    async function GI(II) {
      var JI, iI;
      if ((0, VI.d)() || bI) return;
      const mI = II();
      if (!mI) return;
      if (!(0, KI.l)()) return void rI.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: yI.b.appCantSave.text,
        confirmText: "OK"
      });
      bI = !0;
      let EI = null;
      const gI = mI.playbackMarkInTick,
        {
          canIncludeUi: wI,
          includeUiDisabledReason: MI
        } = NI();
      try {
        EI = await async function(II) {
          let {
            hasPlaybackMark: JI,
            canIncludeUi: iI,
            includeUiDisabledReason: pI
          } = II;
          const mI = {
              options: null
            },
            EI = rI.NotificationProvider.showCustomPopup({
              body: II => (0, XI.jsx)(ZI, {
                hasPlaybackMark: JI,
                canIncludeUi: iI,
                includeUiDisabledReason: pI,
                selectionRef: mI,
                closePopup: II
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await EI.getResult() ? null : mI.options
        }({
          hasPlaybackMark: null !== gI,
          canIncludeUi: wI,
          includeUiDisabledReason: MI
        })
      } finally {
        bI = !1
      }
      if (!EI) return;
      const uI = null !== (JI = null === (iI = mI.startFailure) || void 0 === iI ? void 0 : iI.call(mI)) && void 0 !== JI ? JI : null;
      if (null !== uI) return void rI.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: uI
      });
      if (! function(II) {
          return !(0, VI.d)() && ((0, VI.f)(!0), II.holdInput(!0), !0)
        }(mI)) return;
      let xI = null;
      try {
        xI = await AI(EI.includeUi, (() => mI.canvas()), mI.Zk)
      } catch (CI) {
        return console.error("Failed to create video stream for export", CI), WI(mI), void rI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: CI instanceof Error ? CI.message : "Could not start capture."
        })
      }
      let kI = null;
      const DI = [];
      let LI = null,
        HI = null;
      try {
        var qI, hI, nI;
        kI = mI.playbackSpeed(), mI.closeViewer(), mI.setPlaybackSpeed(1), mI.pause(), mI.seekToTick(null !== gI && void 0 !== gI ? gI : 0);
        const II = await async function() {
          const II = cI.Howler.masterGain;
          if (!cI.Howler.ctx || !II) return null;
          await cI.Howler.ctx.resume();
          const JI = cI.Howler.ctx.createMediaStreamDestination();
          II.connect(JI), FI = JI;
          const [iI] = JI.stream.getAudioTracks();
          return null !== iI && void 0 !== iI ? iI : null
        }();
        HI = new MediaStream;
        for (const pI of xI.getVideoTracks()) HI.addTrack(pI);
        II && HI.addTrack(II);
        const JI = function(II) {
          const JI = PI(eI(II));
          if (!JI) throw new Error(`No MediaRecorder mime type available for ${II}`);
          return JI
        }(EI.format);
        LI = new MediaRecorder(HI, {
          mimeType: JI,
          videoBitsPerSecond: 8e6
        }), LI.ondataavailable = II => {
          II.data.size > 0 && DI.push(II.data)
        };
        const iI = new Promise((II => {
          LI.onstop = () => {
            II()
          }
        }));
        await (null === (qI = mI.seekSettled) || void 0 === qI ? void 0 : qI.call(mI));
        const [wI] = xI.getVideoTracks();
        LI.start(250), mI.play();
        const MI = await
        function(II, JI, iI) {
          return new Promise((pI => {
            let rI = !1;
            const mI = II => {
                rI || (rI = !0, gI(), JI.removeEventListener("ended", EI), pI(II))
              },
              EI = () => {
                mI("captureLost")
              },
              gI = II.watchPlayback((() => {
                II.isPlaying() || mI("completed")
              }));
            JI.addEventListener("ended", EI), iI.onerror = () => {
              mI("recorderError")
            }, "ended" !== JI.readyState ? II.isPlaying() || mI("completed") : mI("captureLost")
          }))
        }(mI, wI, LI);
        if (mI.pause(), "inactive" !== LI.state && LI.stop(), await iI, "captureLost" === MI) return void rI.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === MI) return void rI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const uI = null !== (hI = null === (nI = mI.playbackFailure) || void 0 === nI ? void 0 : nI.call(mI)) && void 0 !== hI ? hI : null;
        if (null !== uI) return void rI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${uI} Nothing was saved.`
        });
        const XI = new Blob(DI, {
          type: JI
        });
        XI.size > 0 ? (0, pI.e)(XI, function(II, JI) {
          const iI = function(II) {
            return "mp4" === II ? "mp4" : "webm"
          }(JI);
          if (II) return `${II.replace(/\.bloxdreplay$/i,"")}.${iI}`;
          return `bloxd-replay-${Date.now()}.${iI}`
        }(mI.fileName(), EI.format)) : rI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (CI) {
        console.error("Replay video export failed", CI), rI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: CI instanceof Error ? CI.message : "Something went wrong while exporting."
        })
      } finally {
        if (LI && "inactive" !== LI.state) try {
          LI.stop()
        } catch (CI) {
          console.error("Failed to stop MediaRecorder", CI)
        }! function() {
          const II = cI.Howler.masterGain;
          if (FI && II) {
            try {
              II.disconnect(FI)
            } catch (CI) {
              console.error("Failed to disconnect Howler export tee", CI)
            }
            FI = null
          } else FI = null
        }();
        for (const II of xI.getTracks()) II.stop();
        if (HI)
          for (const II of HI.getTracks()) II.stop();
        null !== kI && mI.setPlaybackSpeed(kI), mI.pause(), WI(mI), mI.reopenViewer()
      }
    }
    var jI = iI(66616),
      oI = iI(7856),
      fI = iI(4357);
    const sI = jI.HOLD_TIMEOUT_MS + 5e3,
      tI = 50,
      SI = 200;

    function TI(II) {
      var JI;
      return (null === (JI = II.view) || void 0 === JI ? void 0 : JI.state) === oI.vd.Cropping || II.held.includes("crop")
    }

    function dI(II) {
      return GI((() => function(II) {
        var JI, iI, pI, rI, mI, EI;
        const gI = II.viewer(),
          wI = null !== (JI = null === gI || void 0 === gI ? void 0 : gI.view) && void 0 !== JI ? JI : null,
          MI = II.canvas();
        if (!gI || !wI || wI.state === oI.vd.None || 0 === wI.totalTicks || !MI || TI(gI)) return null;
        const uI = null !== (iI = II.now) && void 0 !== iI ? iI : () => performance.now(),
          xI = gI.id,
          kI = () => {
            const JI = II.viewer();
            return JI === gI && JI.id === xI && JI.isOpen ? JI : null
          },
          eI = Math.min(null !== (pI = null === (rI = wI.mark) || void 0 === rI ? void 0 : rI.outTick) && void 0 !== pI ? pI : 1 / 0, wI.totalTicks - 1);
        let PI = null,
          DI = !1;
        const LI = () => {
          var II, JI;
          return (null === (II = kI()) || void 0 === II || null === (JI = II.view) || void 0 === JI ? void 0 : JI.state) === oI.vd.Playing
        };
        return {
          Zk: oI.Fd,
          playbackMarkInTick: null !== (mI = null === (EI = wI.mark) || void 0 === EI ? void 0 : EI.inTick) && void 0 !== mI ? mI : null,
          startFailure: () => {
            const II = kI();
            return null === II ? "Another replay opened. Export it again from there." : TI(II) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var II, JI;
            return null !== (II = null === (JI = kI()) || void 0 === JI ? void 0 : JI.fileName) && void 0 !== II ? II : null
          },
          playbackSpeed: () => {
            var II, JI, iI;
            return null !== (II = null === (JI = kI()) || void 0 === JI || null === (iI = JI.view) || void 0 === iI ? void 0 : iI.speed) && void 0 !== II ? II : 1
          },
          setPlaybackSpeed: II => {
            var JI;
            null === (JI = kI()) || void 0 === JI || JI.setSpeed(II)
          },
          play: () => {
            var II;
            DI = !1, PI = uI(), null === (II = kI()) || void 0 === II || II.play()
          },
          pause: () => {
            var II;
            null === (II = kI()) || void 0 === II || II.pause()
          },
          seekToTick: II => {
            var JI;
            null === (JI = kI()) || void 0 === JI || JI.seek(II, !0)
          },
          seekSettled: () => new Promise((II => {
            const JI = setInterval((() => {
              const iI = kI();
              null === iI ? (clearInterval(JI), II()) : iI.held.includes("seek") || (clearInterval(JI), setTimeout(II, SI))
            }), tI)
          })),
          isPlaying: () => {
            var II, JI, iI;
            return null !== PI && null !== kI() && (!!LI() || !DI && (null !== (II = null === (JI = kI()) || void 0 === JI || null === (iI = JI.view) || void 0 === iI ? void 0 : iI.Tx) && void 0 !== II ? II : 0) < eI && uI() - PI < sI)
          },
          watchPlayback: JI => {
            const iI = II.watchViewer((() => {
                DI ||= null !== PI && LI(), JI()
              })),
              pI = setTimeout(JI, sI + 1);
            return () => {
              clearTimeout(pI), iI()
            }
          },
          playbackFailure: () => {
            var II, JI;
            const iI = kI();
            return null === iI ? "The replay closed before the video finished." : (null !== (II = null === (JI = iI.view) || void 0 === JI ? void 0 : JI.Tx) && void 0 !== II ? II : 0) >= eI ? null : DI ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => MI,
          closeViewer: () => {
            II.requestViewer("close")
          },
          reopenViewer: () => {
            II.requestViewer("open")
          },
          holdInput: fI.f
        }
      }(II)))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);