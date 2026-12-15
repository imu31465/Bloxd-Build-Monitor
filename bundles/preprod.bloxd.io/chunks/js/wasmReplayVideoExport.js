export const id = 94;
export const ids = [86, 94, 129];
export const modules = {
  38665: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      i: () => xD,
      m: () => uD,
      n: () => pD,
      r: () => dD
    });
    var kD = FD(105),
      sD = FD(2493);
    const UD = ".bloxdreplay",
      xD = "application/octet-stream";

    function dD() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${UD}`
    }

    function uD() {
      return !(0, kD.isMobileApp)()
    }

    function pD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dD();
      return (0, sD.c)(new Blob([DD], {
        type: xD
      }), JD), JD
    }
  },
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
  12289: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      g: () => pD,
      i: () => zD,
      m: () => uD
    });
    var kD = FD(22);
    const sD = 1500,
      UD = 1e3,
      xD = {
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
      dD = new Set(Object.values(xD).filter((DD => "Error" === DD.type)).map((DD => DD.text)));

    function uD(DD) {
      return DD instanceof Error && dD.has(DD.message) ? DD.message : void 0
    }

    function pD(DD) {
      kD.h.zj("hideBottomMessage", DD.text)
    }

    function zD(DD) {
      var JD;
      const FD = null !== (JD = DD.timeoutMs) && void 0 !== JD ? JD : "Error" === DD.type ? sD : UD;
      kD.h.zj("showBottomMessage", {
        message: DD.text,
        timeoutLength: FD,
        type: DD.type
      })
    }
  },
  7616: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      Howl: () => sD.Howl,
      Howler: () => sD.Howler,
      howlerOutput: () => uD,
      howlerResumed: () => qD,
      musicOutput: () => SD,
      readyAudioContext: () => cD,
      resumeHowler: () => nD,
      whenAudioOutput: () => rD
    });
    var kD, sD = FD(7620),
      UD = FD(6184),
      xD = FD(6942);
    const dD = sD.Howler,
      uD = dD;

    function pD() {
      var DD, JD;
      if (dD.ctx || !dD.usingWebAudio || "undefined" === typeof AudioContext || !(0, xD.l)()) return;
      const FD = navigator.audioSession;
      let kD;
      "auto" === (null === FD || void 0 === FD ? void 0 : FD.type) && (FD.type = "ambient");
      try {
        kD = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sD = kD.createGain();
      sD.gain.setValueAtTime(dD._muted ? 0 : null !== (DD = dD._volume) && void 0 !== DD ? DD : 1, kD.currentTime), sD.connect(kD.destination), dD.ctx = kD, dD.masterGain = sD, null === (JD = dD._setup) || void 0 === JD || JD.call(dD)
    }
    dD._mobileUnloaded = !0;
    const zD = dD.volume.bind(sD.Howler);
    dD.volume = function() {
      return pD(), zD(...arguments)
    };
    const jD = dD.mute.bind(sD.Howler);
    dD.mute = DD => (pD(), jD(DD));
    const tD = sD.Howl.prototype,
      eD = tD.init;
    tD.init = function(DD) {
      return pD(), eD.call(this, DD)
    };
    let yD = [];
    const hD = dD._setup;

    function rD(DD) {
      dD.ctx && dD.masterGain ? DD() : yD.push(DD)
    }

    function GD() {
      for (; dD._html5AudioPool.length < dD.html5PoolSize;) {
        const DD = new Audio;
        DD._unlocked = !0, dD._releaseHtml5Audio(DD)
      }
      for (const JD of dD._howls)
        if (!JD._webAudio)
          for (const FD of JD._getSoundIds()) {
            var DD;
            const kD = null === (DD = JD._soundById(FD)) || void 0 === DD ? void 0 : DD._node;
            kD && !kD._unlocked && (kD._unlocked = !0, kD.load())
          }
    }
    dD._setup = function() {
      if (null === hD || void 0 === hD || hD.call(this), dD.ctx && dD.masterGain && yD.length > 0) {
        const JD = yD;
        yD = [];
        for (const FD of JD) try {
          FD()
        } catch (DD) {
          console.error("Audio output waiter failed", DD)
        }
      }
    }, (0, xD.l)() && (dD._unlockAudio = () => {
      const DD = dD.ctx;
      if (dD._audioUnlocked || !DD) return;
      dD.autoUnlock = !1;
      const JD = DD.createBuffer(1, 1, 22050);
      dD._scratchBuffer = JD;
      const FD = new AbortController;
      let kD = "afterPaint";
      const sD = () => {
          var kD;
          if (dD._audioUnlocked) return;
          null === (kD = dD._autoResume) || void 0 === kD || kD.call(dD);
          const sD = DD.createBufferSource();
          sD.buffer = JD, sD.connect(DD.destination), sD.start(0), DD.resume().catch((() => {})), sD.onended = () => {
            sD.disconnect(0), dD._audioUnlocked = !0, FD.abort();
            for (const DD of dD._howls) DD._emit("unlock")
          }
        },
        uD = () => {
          GD(), sD()
        },
        pD = JD => {
          if (GD(), "inTap" === kD) {
            if ("running" === DD.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sD()
          } else "afterPaint" === kD && (kD = "queued", (0, UD.d)(JD.timeStamp, (() => {
            kD = "inTap", sD()
          })))
        };
      for (const UD of ["touchstart", "touchend"]) document.addEventListener(UD, uD, {
        capture: !0,
        signal: FD.signal
      });
      for (const UD of xD.b) document.addEventListener(UD, pD, {
        capture: !0,
        signal: FD.signal
      })
    });
    let BD = 0;
    const LD = null === (kD = dD._autoSuspend) || void 0 === kD ? void 0 : kD.bind(sD.Howler);

    function SD() {
      cD();
      const {
        ctx: DD,
        masterGain: JD
      } = dD;
      return DD && JD ? {
        ctx: DD,
        destination: JD,
        holdAwake: DD => {
          var JD, FD;
          (BD += DD ? 1 : -1, DD) ? null === (JD = dD._autoResume) || void 0 === JD || JD.call(dD): null === (FD = dD._autoSuspend) || void 0 === FD || FD.call(dD)
        },
        sleep: () => {
          var JD;
          if (BD > 0 || "suspending" === dD.state || "running" !== DD.state) return;
          fD(), null === (JD = dD._autoSuspend) || void 0 === JD || JD.call(dD);
          const FD = dD._suspendTimer;
          if (null === FD || void 0 === FD) return;
          clearTimeout(FD), dD._suspendTimer = null, dD.state = "suspending";
          const kD = () => {
            var DD, JD;
            (dD.state = "suspended", dD._resumeAfterSuspend) && (delete dD._resumeAfterSuspend, null === (DD = dD._autoResume) || void 0 === DD || DD.call(dD), null === (JD = dD._autoSuspend) || void 0 === JD || JD.call(dD))
          };
          DD.suspend().then(kD, kD)
        },
        wake: nD
      } : null
    }

    function fD() {
      dD._suspendTimer && (clearTimeout(dD._suspendTimer), dD._suspendTimer = null)
    }

    function nD() {
      const DD = dD.ctx;
      if (DD && "running" !== DD.state) {
        if ("suspending" === dD.state) return dD._resumeAfterSuspend = !0, void DD.resume().catch((() => {}));
        fD(), DD.resume().then(ID, (() => {}))
      }
    }

    function qD() {
      "suspending" !== dD.state ? ID() : dD._resumeAfterSuspend = !0
    }

    function ID() {
      var DD;
      dD.state = "running";
      for (const JD of dD._howls) JD._emit("resume");
      null === (DD = dD._autoSuspend) || void 0 === DD || DD.call(dD)
    }

    function cD() {
      var DD;
      (dD.volume(), dD.ctx && dD.autoUnlock) && (null === (DD = dD._unlockAudio) || void 0 === DD || DD.call(dD))
    }
    LD && (dD._autoSuspend = () => BD > 0 ? sD.Howler : LD()), Promise.all([FD.e(247), FD.e(246)]).then((() => FD(12608))).catch((DD => {
      console.error("Button click sound failed to load", DD)
    }))
  },
  55327: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      g: () => sD
    });
    const kD = ["recording", "freecam", "keyframe"];

    function sD() {
      const DD = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(DD[1]) << 32n | BigInt(DD[0])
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
  },
  66129: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      MESH_TAIL_MS: () => RD,
      PLAY_START_TIMEOUT_MS: () => ND,
      startWasmReplayVideoExport: () => oD
    });
    var kD = FD(2493),
      sD = FD(1748),
      UD = FD(66),
      xD = FD(1319),
      dD = FD.n(xD),
      uD = FD(1862),
      pD = FD(1558),
      zD = FD(105);
    const jD = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      tD = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function eD(DD) {
      return "webm" === DD ? jD : tD
    }

    function yD(DD) {
      for (const JD of DD)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(JD)) return JD;
      return null
    }

    function hD(DD) {
      return null !== yD(eD(DD))
    }
    var rD = FD(1530),
      GD = FD(1349);
    const BD = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function LD() {
      return hD("webm") ? "webm" : hD("mp4") ? "mp4" : "webm"
    }

    function SD(DD) {
      let {
        cards: JD
      } = DD;
      return (0, GD.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: JD.map((DD => (0, GD.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, GD.jsx)(rD.e, {
            level: 2,
            className: dD()("ReplayVideoExportOptionCard", {
              Selected: DD.selected,
              Disabled: DD.disabled
            }),
            onClick: () => {
              DD.disabled || DD.onSelect()
            },
            children: (0, GD.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, GD.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: DD.label
              }), (0, GD.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: DD.description
              })]
            })
          }), DD.disabled && DD.disabledReason && (0, GD.jsx)(rD.e, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: DD.disabledReason
          })]
        }, DD.id)))
      })
    }
    const fD = (0, UD.memo)((function(DD) {
      let {
        hasPlaybackMark: JD,
        canIncludeUi: FD,
        includeUiDisabledReason: kD,
        selectionRef: sD,
        closePopup: xD
      } = DD;
      const dD = hD("webm") || hD("mp4"),
        [jD, tD] = (0, UD.useState)(LD),
        [eD, yD] = (0, UD.useState)(FD),
        rD = dD && hD(jD);
      if (!dD) {
        const DD = (0, zD.isMobile)() ? "screen recording" : "OBS";
        return (0, GD.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, GD.jsx)(pD.c, {
            children: "Can't export video"
          }), (0, GD.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${DD}.`
          }), (0, GD.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, GD.jsx)(uD.S, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                sD.options = null, xD()
              },
              children: "Close"
            })
          })]
        })
      }
      const fD = JD ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        nD = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !eD,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            yD(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: eD,
          disabled: !FD,
          disabledReason: kD,
          onSelect: () => {
            yD(!0)
          }
        }],
        qD = BD.map((DD => {
          const JD = hD(DD.id);
          return {
            id: DD.id,
            label: DD.label,
            description: DD.description,
            selected: jD === DD.id,
            disabled: !JD,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              tD(DD.id)
            }
          }
        }));
      return (0, GD.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, GD.jsx)(pD.c, {
          children: "Export video?"
        }), (0, GD.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: fD
        }), (0, GD.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, GD.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, GD.jsx)(SD, {
            cards: nD
          })]
        }), (0, GD.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, GD.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, GD.jsx)(SD, {
            cards: qD
          })]
        }), (0, GD.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, GD.jsx)(uD.q, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !rD,
            onClick: () => {
              sD.options = {
                format: jD,
                includeUi: FD && eD
              }, xD()
            },
            children: "Export"
          }), (0, GD.jsx)(uD.S, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              sD.options = null, xD()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var nD = FD(38665),
      qD = FD(12289),
      ID = FD(7616),
      cD = FD(6956),
      CD = FD(6951);
    let ZD = null;

    function VD() {
      return function() {
        const DD = (0, CD.c)();
        for (const {
            group: JD,
            dataAttr: FD
          }
          of cD.f)
          if (FD && DD[JD]) return !0;
        return !1
      }() ? function() {
        var DD;
        return "function" === typeof(null === (DD = navigator.mediaDevices) || void 0 === DD ? void 0 : DD.getDisplayMedia)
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
    async function bD(DD, JD, FD) {
      return DD ? async function() {
        const DD = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const JD of DD.getAudioTracks()) JD.stop(), DD.removeTrack(JD);
        return DD
      }(): JD().captureStream(Math.max(1, Math.round(FD)))
    }
    var TD = FD(43960);
    let iD = !1;

    function mD(DD) {
      DD.holdInput(!1), (0, TD.e)(!1)
    }
    async function KD(DD) {
      var JD, FD;
      if ((0, TD.d)() || iD) return;
      const UD = DD();
      if (!UD) return;
      if (!(0, nD.m)()) return void sD.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: qD.e.appCantSave.text,
        confirmText: "OK"
      });
      iD = !0;
      let xD = null;
      const dD = UD.playbackMarkInTick,
        {
          canIncludeUi: uD,
          includeUiDisabledReason: pD
        } = VD();
      try {
        xD = await async function(DD) {
          let {
            hasPlaybackMark: JD,
            canIncludeUi: FD,
            includeUiDisabledReason: kD
          } = DD;
          const UD = {
              options: null
            },
            xD = sD.NotificationProvider.showCustomPopup({
              body: DD => (0, GD.jsx)(fD, {
                hasPlaybackMark: JD,
                canIncludeUi: FD,
                includeUiDisabledReason: kD,
                selectionRef: UD,
                closePopup: DD
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await xD.getResult() ? null : UD.options
        }({
          hasPlaybackMark: null !== dD,
          canIncludeUi: uD,
          includeUiDisabledReason: pD
        })
      } finally {
        iD = !1
      }
      if (!xD) return;
      const zD = null !== (JD = null === (FD = UD.startFailure) || void 0 === FD ? void 0 : FD.call(UD)) && void 0 !== JD ? JD : null;
      if (null !== zD) return void sD.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: zD
      });
      if (! function(DD) {
          return !(0, TD.d)() && ((0, TD.e)(!0), DD.holdInput(!0), !0)
        }(UD)) return;
      let jD = null;
      try {
        jD = await bD(xD.includeUi, (() => UD.canvas()), UD.tt)
      } catch (CD) {
        return console.error("Failed to create video stream for export", CD), mD(UD), void sD.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: CD instanceof Error ? CD.message : "Could not start capture."
        })
      }
      let tD = null;
      const hD = [];
      let rD = null,
        BD = null;
      try {
        var LD, SD, cD;
        tD = UD.playbackSpeed(), UD.closeViewer(), UD.setPlaybackSpeed(1), UD.pause(), UD.seekToTick(null !== dD && void 0 !== dD ? dD : 0);
        const DD = await async function() {
          const DD = ID.Howler.masterGain;
          if (!ID.Howler.ctx || !DD) return null;
          await ID.Howler.ctx.resume();
          const JD = ID.Howler.ctx.createMediaStreamDestination();
          DD.connect(JD), ZD = JD;
          const [FD] = JD.stream.getAudioTracks();
          return null !== FD && void 0 !== FD ? FD : null
        }();
        BD = new MediaStream;
        for (const kD of jD.getVideoTracks()) BD.addTrack(kD);
        DD && BD.addTrack(DD);
        const JD = function(DD) {
          const JD = yD(eD(DD));
          if (!JD) throw new Error(`No MediaRecorder mime type available for ${DD}`);
          return JD
        }(xD.format);
        rD = new MediaRecorder(BD, {
          mimeType: JD,
          videoBitsPerSecond: 8e6
        }), rD.ondataavailable = DD => {
          DD.data.size > 0 && hD.push(DD.data)
        };
        const FD = new Promise((DD => {
          rD.onstop = () => {
            DD()
          }
        }));
        await (null === (LD = UD.seekSettled) || void 0 === LD ? void 0 : LD.call(UD));
        const [uD] = jD.getVideoTracks();
        rD.start(250), UD.play();
        const pD = await
        function(DD, JD, FD) {
          return new Promise((kD => {
            let sD = !1;
            const UD = DD => {
                sD || (sD = !0, dD(), JD.removeEventListener("ended", xD), kD(DD))
              },
              xD = () => {
                UD("captureLost")
              },
              dD = DD.watchPlayback((() => {
                DD.isPlaying() || UD("completed")
              }));
            JD.addEventListener("ended", xD), FD.onerror = () => {
              UD("recorderError")
            }, "ended" !== JD.readyState ? DD.isPlaying() || UD("completed") : UD("captureLost")
          }))
        }(UD, uD, rD);
        if (UD.pause(), "inactive" !== rD.state && rD.stop(), await FD, "captureLost" === pD) return void sD.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === pD) return void sD.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const zD = null !== (SD = null === (cD = UD.playbackFailure) || void 0 === cD ? void 0 : cD.call(UD)) && void 0 !== SD ? SD : null;
        if (null !== zD) return void sD.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${zD} Nothing was saved.`
        });
        const GD = new Blob(hD, {
          type: JD
        });
        GD.size > 0 ? (0, kD.c)(GD, function(DD, JD) {
          const FD = function(DD) {
            return "mp4" === DD ? "mp4" : "webm"
          }(JD);
          if (DD) return `${DD.replace(/\.bloxdreplay$/i,"")}.${FD}`;
          return `bloxd-replay-${Date.now()}.${FD}`
        }(UD.fileName(), xD.format)) : sD.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (CD) {
        console.error("Replay video export failed", CD), sD.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: CD instanceof Error ? CD.message : "Something went wrong while exporting."
        })
      } finally {
        if (rD && "inactive" !== rD.state) try {
          rD.stop()
        } catch (CD) {
          console.error("Failed to stop MediaRecorder", CD)
        }! function() {
          const DD = ID.Howler.masterGain;
          if (ZD && DD) {
            try {
              DD.disconnect(ZD)
            } catch (CD) {
              console.error("Failed to disconnect Howler export tee", CD)
            }
            ZD = null
          } else ZD = null
        }();
        for (const DD of jD.getTracks()) DD.stop();
        if (BD)
          for (const DD of BD.getTracks()) DD.stop();
        null !== tD && UD.setPlaybackSpeed(tD), UD.pause(), mD(UD), UD.reopenViewer()
      }
    }
    var ED = FD(66135),
      YD = FD(7543),
      MD = FD(4132);
    const ND = ED.HOLD_TIMEOUT_MS + 5e3,
      aD = 50,
      RD = 200;

    function HD(DD) {
      var JD;
      return (null === (JD = DD.view) || void 0 === JD ? void 0 : JD.state) === YD.md.Cropping || DD.held.includes("crop")
    }

    function oD(DD) {
      return KD((() => function(DD) {
        var JD, FD, kD, sD, UD, xD;
        const dD = DD.viewer(),
          uD = null !== (JD = null === dD || void 0 === dD ? void 0 : dD.view) && void 0 !== JD ? JD : null,
          pD = DD.canvas();
        if (!dD || !uD || uD.state === YD.md.None || 0 === uD.totalTicks || !pD || HD(dD)) return null;
        const zD = null !== (FD = DD.now) && void 0 !== FD ? FD : () => performance.now(),
          jD = dD.id,
          tD = () => {
            const JD = DD.viewer();
            return JD === dD && JD.id === jD && JD.isOpen ? JD : null
          },
          eD = Math.min(null !== (kD = null === (sD = uD.mark) || void 0 === sD ? void 0 : sD.outTick) && void 0 !== kD ? kD : 1 / 0, uD.totalTicks - 1);
        let yD = null,
          hD = !1;
        const rD = () => {
          var DD, JD;
          return (null === (DD = tD()) || void 0 === DD || null === (JD = DD.view) || void 0 === JD ? void 0 : JD.state) === YD.md.Playing
        };
        return {
          tt: YD.wd,
          playbackMarkInTick: null !== (UD = null === (xD = uD.mark) || void 0 === xD ? void 0 : xD.inTick) && void 0 !== UD ? UD : null,
          startFailure: () => {
            const DD = tD();
            return null === DD ? "Another replay opened. Export it again from there." : HD(DD) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var DD, JD;
            return null !== (DD = null === (JD = tD()) || void 0 === JD ? void 0 : JD.fileName) && void 0 !== DD ? DD : null
          },
          playbackSpeed: () => {
            var DD, JD, FD;
            return null !== (DD = null === (JD = tD()) || void 0 === JD || null === (FD = JD.view) || void 0 === FD ? void 0 : FD.speed) && void 0 !== DD ? DD : 1
          },
          setPlaybackSpeed: DD => {
            var JD;
            null === (JD = tD()) || void 0 === JD || JD.setSpeed(DD)
          },
          play: () => {
            var DD;
            hD = !1, yD = zD(), null === (DD = tD()) || void 0 === DD || DD.play()
          },
          pause: () => {
            var DD;
            null === (DD = tD()) || void 0 === DD || DD.pause()
          },
          seekToTick: DD => {
            var JD;
            null === (JD = tD()) || void 0 === JD || JD.seek(DD, !0)
          },
          seekSettled: () => new Promise((DD => {
            const JD = setInterval((() => {
              const FD = tD();
              null === FD ? (clearInterval(JD), DD()) : FD.held.includes("seek") || (clearInterval(JD), setTimeout(DD, RD))
            }), aD)
          })),
          isPlaying: () => {
            var DD, JD, FD;
            return null !== yD && null !== tD() && (!!rD() || !hD && (null !== (DD = null === (JD = tD()) || void 0 === JD || null === (FD = JD.view) || void 0 === FD ? void 0 : FD.Yj) && void 0 !== DD ? DD : 0) < eD && zD() - yD < ND)
          },
          watchPlayback: JD => {
            const FD = DD.watchViewer((() => {
                hD ||= null !== yD && rD(), JD()
              })),
              kD = setTimeout(JD, ND + 1);
            return () => {
              clearTimeout(kD), FD()
            }
          },
          playbackFailure: () => {
            var DD, JD;
            const FD = tD();
            return null === FD ? "The replay closed before the video finished." : (null !== (DD = null === (JD = FD.view) || void 0 === JD ? void 0 : JD.Yj) && void 0 !== DD ? DD : 0) >= eD ? null : hD ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => pD,
          closeViewer: () => {
            DD.requestViewer("close")
          },
          reopenViewer: () => {
            DD.requestViewer("open")
          },
          holdInput: MD.i
        }
      }(DD)))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);