export const id = 91;
export const ids = [83, 91, 127];
export const modules = {
  37336: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      h: () => xT,
      k: () => GT,
      o: () => oT,
      q: () => YT
    });
    var dT = NT(120),
      yT = NT(2242);
    const rT = ".bloxdreplay",
      xT = "application/octet-stream";

    function YT() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${rT}`
    }

    function GT() {
      return !(0, dT.isMobileApp)()
    }

    function oT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YT();
      return (0, yT.d)(new Blob([TT], {
        type: xT
      }), wT), wT
    }
  },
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
  11707: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      h: () => oT,
      i: () => VT,
      j: () => GT
    });
    var dT = NT(32);
    const yT = 1500,
      rT = 1e3,
      xT = {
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
      YT = new Set(Object.values(xT).filter((TT => "Error" === TT.type)).map((TT => TT.text)));

    function GT(TT) {
      return TT instanceof Error && YT.has(TT.message) ? TT.message : void 0
    }

    function oT(TT) {
      dT.h.Xh("hideBottomMessage", TT.text)
    }

    function VT(TT) {
      var wT;
      const NT = null !== (wT = TT.timeoutMs) && void 0 !== wT ? wT : "Error" === TT.type ? yT : rT;
      dT.h.Xh("showBottomMessage", {
        message: TT.text,
        timeoutLength: NT,
        type: TT.type
      })
    }
  },
  7311: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      Howl: () => yT.Howl,
      Howler: () => yT.Howler,
      howlerOutput: () => GT,
      howlerResumed: () => kT,
      musicOutput: () => MT,
      readyAudioContext: () => UT,
      resumeHowler: () => fT,
      whenAudioOutput: () => RT
    });
    var dT, yT = NT(7314),
      rT = NT(5962),
      xT = NT(6704);
    const YT = yT.Howler,
      GT = YT;

    function oT() {
      var TT, wT;
      if (YT.ctx || !YT.usingWebAudio || "undefined" === typeof AudioContext || !(0, xT.j)()) return;
      const NT = navigator.audioSession;
      let dT;
      "auto" === (null === NT || void 0 === NT ? void 0 : NT.type) && (NT.type = "ambient");
      try {
        dT = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const yT = dT.createGain();
      yT.gain.setValueAtTime(YT._muted ? 0 : null !== (TT = YT._volume) && void 0 !== TT ? TT : 1, dT.currentTime), yT.connect(dT.destination), YT.ctx = dT, YT.masterGain = yT, null === (wT = YT._setup) || void 0 === wT || wT.call(YT)
    }
    YT._mobileUnloaded = !0;
    const VT = YT.volume.bind(yT.Howler);
    YT.volume = function() {
      return oT(), VT(...arguments)
    };
    const hT = YT.mute.bind(yT.Howler);
    YT.mute = TT => (oT(), hT(TT));
    const mT = yT.Howl.prototype,
      WT = mT.init;
    mT.init = function(TT) {
      return oT(), WT.call(this, TT)
    };
    let BT = [];
    const FT = YT._setup;

    function RT(TT) {
      YT.ctx && YT.masterGain ? TT() : BT.push(TT)
    }

    function ST() {
      for (; YT._html5AudioPool.length < YT.html5PoolSize;) {
        const TT = new Audio;
        TT._unlocked = !0, YT._releaseHtml5Audio(TT)
      }
      for (const wT of YT._howls)
        if (!wT._webAudio)
          for (const NT of wT._getSoundIds()) {
            var TT;
            const dT = null === (TT = wT._soundById(NT)) || void 0 === TT ? void 0 : TT._node;
            dT && !dT._unlocked && (dT._unlocked = !0, dT.load())
          }
    }
    YT._setup = function() {
      if (null === FT || void 0 === FT || FT.call(this), YT.ctx && YT.masterGain && BT.length > 0) {
        const wT = BT;
        BT = [];
        for (const NT of wT) try {
          NT()
        } catch (TT) {
          console.error("Audio output waiter failed", TT)
        }
      }
    }, (0, xT.j)() && (YT._unlockAudio = () => {
      const TT = YT.ctx;
      if (YT._audioUnlocked || !TT) return;
      YT.autoUnlock = !1;
      const wT = TT.createBuffer(1, 1, 22050);
      YT._scratchBuffer = wT;
      const NT = new AbortController;
      let dT = "afterPaint";
      const yT = () => {
          var dT;
          if (YT._audioUnlocked) return;
          null === (dT = YT._autoResume) || void 0 === dT || dT.call(YT);
          const yT = TT.createBufferSource();
          yT.buffer = wT, yT.connect(TT.destination), yT.start(0), TT.resume().catch((() => {})), yT.onended = () => {
            yT.disconnect(0), YT._audioUnlocked = !0, NT.abort();
            for (const TT of YT._howls) TT._emit("unlock")
          }
        },
        GT = () => {
          ST(), yT()
        },
        oT = wT => {
          if (ST(), "inTap" === dT) {
            if ("running" === TT.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), yT()
          } else "afterPaint" === dT && (dT = "queued", (0, rT.e)(wT.timeStamp, (() => {
            dT = "inTap", yT()
          })))
        };
      for (const rT of ["touchstart", "touchend"]) document.addEventListener(rT, GT, {
        capture: !0,
        signal: NT.signal
      });
      for (const rT of xT.c) document.addEventListener(rT, oT, {
        capture: !0,
        signal: NT.signal
      })
    });
    let AT = 0;
    const DT = null === (dT = YT._autoSuspend) || void 0 === dT ? void 0 : dT.bind(yT.Howler);

    function MT() {
      UT();
      const {
        ctx: TT,
        masterGain: wT
      } = YT;
      return TT && wT ? {
        ctx: TT,
        destination: wT,
        holdAwake: TT => {
          var wT, NT;
          (AT += TT ? 1 : -1, TT) ? null === (wT = YT._autoResume) || void 0 === wT || wT.call(YT): null === (NT = YT._autoSuspend) || void 0 === NT || NT.call(YT)
        },
        sleep: () => {
          var wT;
          if (AT > 0 || "suspending" === YT.state || "running" !== TT.state) return;
          uT(), null === (wT = YT._autoSuspend) || void 0 === wT || wT.call(YT);
          const NT = YT._suspendTimer;
          if (null === NT || void 0 === NT) return;
          clearTimeout(NT), YT._suspendTimer = null, YT.state = "suspending";
          const dT = () => {
            var TT, wT;
            (YT.state = "suspended", YT._resumeAfterSuspend) && (delete YT._resumeAfterSuspend, null === (TT = YT._autoResume) || void 0 === TT || TT.call(YT), null === (wT = YT._autoSuspend) || void 0 === wT || wT.call(YT))
          };
          TT.suspend().then(dT, dT)
        },
        wake: fT
      } : null
    }

    function uT() {
      YT._suspendTimer && (clearTimeout(YT._suspendTimer), YT._suspendTimer = null)
    }

    function fT() {
      const TT = YT.ctx;
      if (TT && "running" !== TT.state) {
        if ("suspending" === YT.state) return YT._resumeAfterSuspend = !0, void TT.resume().catch((() => {}));
        uT(), TT.resume().then(XT, (() => {}))
      }
    }

    function kT() {
      "suspending" !== YT.state ? XT() : YT._resumeAfterSuspend = !0
    }

    function XT() {
      var TT;
      YT.state = "running";
      for (const wT of YT._howls) wT._emit("resume");
      null === (TT = YT._autoSuspend) || void 0 === TT || TT.call(YT)
    }

    function UT() {
      var TT;
      (YT.volume(), YT.ctx && YT.autoUnlock) && (null === (TT = YT._unlockAudio) || void 0 === TT || TT.call(YT))
    }
    DT && (YT._autoSuspend = () => AT > 0 ? yT.Howler : DT()), Promise.all([NT.e(239), NT.e(238)]).then((() => NT(12041))).catch((TT => {
      console.error("Button click sound failed to load", TT)
    }))
  },
  52994: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT,
      i: () => yT
    });
    const dT = ["recording", "freecam", "keyframe"];

    function yT() {
      const TT = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(TT[1]) << 32n | BigInt(TT[0])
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
  },
  63948: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      MESH_TAIL_MS: () => sT,
      PLAY_START_TIMEOUT_MS: () => qT,
      startWasmReplayVideoExport: () => pT
    });
    var dT = NT(2242),
      yT = NT(1720),
      rT = NT(78),
      xT = NT(1318),
      YT = NT.n(xT),
      GT = NT(1828),
      oT = NT(1535),
      VT = NT(120);
    const hT = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      mT = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function WT(TT) {
      return "webm" === TT ? hT : mT
    }

    function BT(TT) {
      for (const wT of TT)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(wT)) return wT;
      return null
    }

    function FT(TT) {
      return null !== BT(WT(TT))
    }
    var RT = NT(1501),
      ST = NT(1513);
    const AT = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function DT() {
      return FT("webm") ? "webm" : FT("mp4") ? "mp4" : "webm"
    }

    function MT(TT) {
      let {
        cards: wT
      } = TT;
      return (0, ST.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: wT.map((TT => (0, ST.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, ST.jsx)(RT.d, {
            level: 2,
            className: YT()("ReplayVideoExportOptionCard", {
              Selected: TT.selected,
              Disabled: TT.disabled
            }),
            onClick: () => {
              TT.disabled || TT.onSelect()
            },
            children: (0, ST.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, ST.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: TT.label
              }), (0, ST.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: TT.description
              })]
            })
          }), TT.disabled && TT.disabledReason && (0, ST.jsx)(RT.d, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: TT.disabledReason
          })]
        }, TT.id)))
      })
    }
    const uT = (0, rT.memo)((function(TT) {
      let {
        hasPlaybackMark: wT,
        canIncludeUi: NT,
        includeUiDisabledReason: dT,
        selectionRef: yT,
        closePopup: xT
      } = TT;
      const YT = FT("webm") || FT("mp4"),
        [hT, mT] = (0, rT.useState)(DT),
        [WT, BT] = (0, rT.useState)(NT),
        RT = YT && FT(hT);
      if (!YT) {
        const TT = (0, VT.isMobile)() ? "screen recording" : "OBS";
        return (0, ST.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, ST.jsx)(oT.b, {
            children: "Can't export video"
          }), (0, ST.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${TT}.`
          }), (0, ST.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, ST.jsx)(GT.Q, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                yT.options = null, xT()
              },
              children: "Close"
            })
          })]
        })
      }
      const uT = wT ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        fT = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !WT,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            BT(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: WT,
          disabled: !NT,
          disabledReason: dT,
          onSelect: () => {
            BT(!0)
          }
        }],
        kT = AT.map((TT => {
          const wT = FT(TT.id);
          return {
            id: TT.id,
            label: TT.label,
            description: TT.description,
            selected: hT === TT.id,
            disabled: !wT,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              mT(TT.id)
            }
          }
        }));
      return (0, ST.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, ST.jsx)(oT.b, {
          children: "Export video?"
        }), (0, ST.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: uT
        }), (0, ST.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, ST.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, ST.jsx)(MT, {
            cards: fT
          })]
        }), (0, ST.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, ST.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, ST.jsx)(MT, {
            cards: kT
          })]
        }), (0, ST.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, ST.jsx)(GT.m, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !RT,
            onClick: () => {
              yT.options = {
                format: hT,
                includeUi: NT && WT
              }, xT()
            },
            children: "Export"
          }), (0, ST.jsx)(GT.Q, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              yT.options = null, xT()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var fT = NT(37336),
      kT = NT(11707),
      XT = NT(7311),
      UT = NT(6718),
      lT = NT(6712);
    let bT = null;

    function gT() {
      return function() {
        const TT = (0, lT.e)();
        for (const {
            group: wT,
            dataAttr: NT
          }
          of UT.h)
          if (NT && TT[wT]) return !0;
        return !1
      }() ? function() {
        var TT;
        return "function" === typeof(null === (TT = navigator.mediaDevices) || void 0 === TT ? void 0 : TT.getDisplayMedia)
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
    async function eT(TT, wT, NT) {
      return TT ? async function() {
        const TT = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const wT of TT.getAudioTracks()) wT.stop(), TT.removeTrack(wT);
        return TT
      }(): wT().captureStream(Math.max(1, Math.round(NT)))
    }
    var LT = NT(41996);
    let ET = !1;

    function iT(TT) {
      TT.holdInput(!1), (0, LT.f)(!1)
    }
    async function cT(TT) {
      var wT, NT;
      if ((0, LT.b)() || ET) return;
      const rT = TT();
      if (!rT) return;
      if (!(0, fT.k)()) return void yT.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: kT.e.appCantSave.text,
        confirmText: "OK"
      });
      ET = !0;
      let xT = null;
      const YT = rT.playbackMarkInTick,
        {
          canIncludeUi: GT,
          includeUiDisabledReason: oT
        } = gT();
      try {
        xT = await async function(TT) {
          let {
            hasPlaybackMark: wT,
            canIncludeUi: NT,
            includeUiDisabledReason: dT
          } = TT;
          const rT = {
              options: null
            },
            xT = yT.NotificationProvider.showCustomPopup({
              body: TT => (0, ST.jsx)(uT, {
                hasPlaybackMark: wT,
                canIncludeUi: NT,
                includeUiDisabledReason: dT,
                selectionRef: rT,
                closePopup: TT
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await xT.getResult() ? null : rT.options
        }({
          hasPlaybackMark: null !== YT,
          canIncludeUi: GT,
          includeUiDisabledReason: oT
        })
      } finally {
        ET = !1
      }
      if (!xT) return;
      const VT = null !== (wT = null === (NT = rT.startFailure) || void 0 === NT ? void 0 : NT.call(rT)) && void 0 !== wT ? wT : null;
      if (null !== VT) return void yT.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: VT
      });
      if (! function(TT) {
          return !(0, LT.b)() && ((0, LT.f)(!0), TT.holdInput(!0), !0)
        }(rT)) return;
      let hT = null;
      try {
        hT = await eT(xT.includeUi, (() => rT.canvas()), rT.km)
      } catch (lT) {
        return console.error("Failed to create video stream for export", lT), iT(rT), void yT.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: lT instanceof Error ? lT.message : "Could not start capture."
        })
      }
      let mT = null;
      const FT = [];
      let RT = null,
        AT = null;
      try {
        var DT, MT, UT;
        mT = rT.playbackSpeed(), rT.closeViewer(), rT.setPlaybackSpeed(1), rT.pause(), rT.seekToTick(null !== YT && void 0 !== YT ? YT : 0);
        const TT = await async function() {
          const TT = XT.Howler.masterGain;
          if (!XT.Howler.ctx || !TT) return null;
          await XT.Howler.ctx.resume();
          const wT = XT.Howler.ctx.createMediaStreamDestination();
          TT.connect(wT), bT = wT;
          const [NT] = wT.stream.getAudioTracks();
          return null !== NT && void 0 !== NT ? NT : null
        }();
        AT = new MediaStream;
        for (const dT of hT.getVideoTracks()) AT.addTrack(dT);
        TT && AT.addTrack(TT);
        const wT = function(TT) {
          const wT = BT(WT(TT));
          if (!wT) throw new Error(`No MediaRecorder mime type available for ${TT}`);
          return wT
        }(xT.format);
        RT = new MediaRecorder(AT, {
          mimeType: wT,
          videoBitsPerSecond: 8e6
        }), RT.ondataavailable = TT => {
          TT.data.size > 0 && FT.push(TT.data)
        };
        const NT = new Promise((TT => {
          RT.onstop = () => {
            TT()
          }
        }));
        await (null === (DT = rT.seekSettled) || void 0 === DT ? void 0 : DT.call(rT));
        const [GT] = hT.getVideoTracks();
        RT.start(250), rT.play();
        const oT = await
        function(TT, wT, NT) {
          return new Promise((dT => {
            let yT = !1;
            const rT = TT => {
                yT || (yT = !0, YT(), wT.removeEventListener("ended", xT), dT(TT))
              },
              xT = () => {
                rT("captureLost")
              },
              YT = TT.watchPlayback((() => {
                TT.isPlaying() || rT("completed")
              }));
            wT.addEventListener("ended", xT), NT.onerror = () => {
              rT("recorderError")
            }, "ended" !== wT.readyState ? TT.isPlaying() || rT("completed") : rT("captureLost")
          }))
        }(rT, GT, RT);
        if (rT.pause(), "inactive" !== RT.state && RT.stop(), await NT, "captureLost" === oT) return void yT.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === oT) return void yT.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const VT = null !== (MT = null === (UT = rT.playbackFailure) || void 0 === UT ? void 0 : UT.call(rT)) && void 0 !== MT ? MT : null;
        if (null !== VT) return void yT.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${VT} Nothing was saved.`
        });
        const ST = new Blob(FT, {
          type: wT
        });
        ST.size > 0 ? (0, dT.d)(ST, function(TT, wT) {
          const NT = function(TT) {
            return "mp4" === TT ? "mp4" : "webm"
          }(wT);
          if (TT) return `${TT.replace(/\.bloxdreplay$/i,"")}.${NT}`;
          return `bloxd-replay-${Date.now()}.${NT}`
        }(rT.fileName(), xT.format)) : yT.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (lT) {
        console.error("Replay video export failed", lT), yT.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: lT instanceof Error ? lT.message : "Something went wrong while exporting."
        })
      } finally {
        if (RT && "inactive" !== RT.state) try {
          RT.stop()
        } catch (lT) {
          console.error("Failed to stop MediaRecorder", lT)
        }! function() {
          const TT = XT.Howler.masterGain;
          if (bT && TT) {
            try {
              TT.disconnect(bT)
            } catch (lT) {
              console.error("Failed to disconnect Howler export tee", lT)
            }
            bT = null
          } else bT = null
        }();
        for (const TT of hT.getTracks()) TT.stop();
        if (AT)
          for (const TT of AT.getTracks()) TT.stop();
        null !== mT && rT.setPlaybackSpeed(mT), rT.pause(), iT(rT), rT.reopenViewer()
      }
    }
    var KT = NT(63952),
      jT = NT(7249),
      PT = NT(4054);
    const qT = KT.HOLD_TIMEOUT_MS + 5e3,
      zT = 50,
      sT = 200;

    function aT(TT) {
      var wT;
      return (null === (wT = TT.view) || void 0 === wT ? void 0 : wT.state) === jT.xd.Cropping || TT.held.includes("crop")
    }

    function pT(TT) {
      return cT((() => function(TT) {
        var wT, NT, dT, yT, rT, xT;
        const YT = TT.viewer(),
          GT = null !== (wT = null === YT || void 0 === YT ? void 0 : YT.view) && void 0 !== wT ? wT : null,
          oT = TT.canvas();
        if (!YT || !GT || GT.state === jT.xd.None || 0 === GT.totalTicks || !oT || aT(YT)) return null;
        const VT = null !== (NT = TT.now) && void 0 !== NT ? NT : () => performance.now(),
          hT = YT.id,
          mT = () => {
            const wT = TT.viewer();
            return wT === YT && wT.id === hT && wT.isOpen ? wT : null
          },
          WT = Math.min(null !== (dT = null === (yT = GT.mark) || void 0 === yT ? void 0 : yT.outTick) && void 0 !== dT ? dT : 1 / 0, GT.totalTicks - 1);
        let BT = null,
          FT = !1;
        const RT = () => {
          var TT, wT;
          return (null === (TT = mT()) || void 0 === TT || null === (wT = TT.view) || void 0 === wT ? void 0 : wT.state) === jT.xd.Playing
        };
        return {
          km: jT.Md,
          playbackMarkInTick: null !== (rT = null === (xT = GT.mark) || void 0 === xT ? void 0 : xT.inTick) && void 0 !== rT ? rT : null,
          startFailure: () => {
            const TT = mT();
            return null === TT ? "Another replay opened. Export it again from there." : aT(TT) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var TT, wT;
            return null !== (TT = null === (wT = mT()) || void 0 === wT ? void 0 : wT.fileName) && void 0 !== TT ? TT : null
          },
          playbackSpeed: () => {
            var TT, wT, NT;
            return null !== (TT = null === (wT = mT()) || void 0 === wT || null === (NT = wT.view) || void 0 === NT ? void 0 : NT.speed) && void 0 !== TT ? TT : 1
          },
          setPlaybackSpeed: TT => {
            var wT;
            null === (wT = mT()) || void 0 === wT || wT.setSpeed(TT)
          },
          play: () => {
            var TT;
            FT = !1, BT = VT(), null === (TT = mT()) || void 0 === TT || TT.play()
          },
          pause: () => {
            var TT;
            null === (TT = mT()) || void 0 === TT || TT.pause()
          },
          seekToTick: TT => {
            var wT;
            null === (wT = mT()) || void 0 === wT || wT.seek(TT, !0)
          },
          seekSettled: () => new Promise((TT => {
            const wT = setInterval((() => {
              const NT = mT();
              null === NT ? (clearInterval(wT), TT()) : NT.held.includes("seek") || (clearInterval(wT), setTimeout(TT, sT))
            }), zT)
          })),
          isPlaying: () => {
            var TT, wT, NT;
            return null !== BT && null !== mT() && (!!RT() || !FT && (null !== (TT = null === (wT = mT()) || void 0 === wT || null === (NT = wT.view) || void 0 === NT ? void 0 : NT.wm) && void 0 !== TT ? TT : 0) < WT && VT() - BT < qT)
          },
          watchPlayback: wT => {
            const NT = TT.watchViewer((() => {
                FT ||= null !== BT && RT(), wT()
              })),
              dT = setTimeout(wT, qT + 1);
            return () => {
              clearTimeout(dT), NT()
            }
          },
          playbackFailure: () => {
            var TT, wT;
            const NT = mT();
            return null === NT ? "The replay closed before the video finished." : (null !== (TT = null === (wT = NT.view) || void 0 === wT ? void 0 : wT.wm) && void 0 !== TT ? TT : 0) >= WT ? null : FT ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => oT,
          closeViewer: () => {
            TT.requestViewer("close")
          },
          reopenViewer: () => {
            TT.requestViewer("open")
          },
          holdInput: PT.e
        }
      }(TT)))
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);