export const id = 96;
export const ids = [88, 96, 134];
export const modules = {
  38938: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => IO,
      h: () => kO,
      k: () => aO,
      m: () => uO
    });
    var TO = MO(96),
      SO = MO(2349);
    const HO = ".bloxdreplay",
      IO = "application/octet-stream";

    function uO() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${HO}`
    }

    function kO() {
      return !(0, TO.isMobileApp)()
    }

    function aO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uO();
      return (0, SO.d)(new Blob([OO], {
        type: IO
      }), DO), DO
    }
  },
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
  12899: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      h: () => aO,
      l: () => QO,
      p: () => kO
    });
    var TO = MO(18);
    const SO = 1500,
      HO = 1e3,
      IO = {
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
      uO = new Set(Object.values(IO).filter((OO => "Error" === OO.type)).map((OO => OO.text)));

    function kO(OO) {
      return OO instanceof Error && uO.has(OO.message) ? OO.message : void 0
    }

    function aO(OO) {
      TO.k.kL("hideBottomMessage", OO.text)
    }

    function QO(OO) {
      var DO;
      const MO = null !== (DO = OO.timeoutMs) && void 0 !== DO ? DO : "Error" === OO.type ? SO : HO;
      TO.k.kL("showBottomMessage", {
        message: OO.text,
        timeoutLength: MO,
        type: OO.type
      })
    }
  },
  7799: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      Howl: () => SO.Howl,
      Howler: () => SO.Howler,
      howlerOutput: () => kO,
      howlerResumed: () => UO,
      musicOutput: () => CO,
      readyAudioContext: () => AO,
      resumeHowler: () => KO,
      whenAudioOutput: () => xO
    });
    var TO, SO = MO(7805),
      HO = MO(2136),
      IO = MO(7203);
    const uO = SO.Howler,
      kO = uO;

    function aO() {
      var OO, DO;
      if (uO.ctx || !uO.usingWebAudio || "undefined" === typeof AudioContext || !(0, IO.m)()) return;
      const MO = navigator.audioSession;
      let TO;
      "auto" === (null === MO || void 0 === MO ? void 0 : MO.type) && (MO.type = "ambient");
      try {
        TO = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const SO = TO.createGain();
      SO.gain.setValueAtTime(uO._muted ? 0 : null !== (OO = uO._volume) && void 0 !== OO ? OO : 1, TO.currentTime), SO.connect(TO.destination), uO.ctx = TO, uO.masterGain = SO, null === (DO = uO._setup) || void 0 === DO || DO.call(uO)
    }
    uO._mobileUnloaded = !0;
    const QO = uO.volume.bind(SO.Howler);
    uO.volume = function() {
      return aO(), QO(...arguments)
    };
    const LO = uO.mute.bind(SO.Howler);
    uO.mute = OO => (aO(), LO(OO));
    const gO = SO.Howl.prototype,
      zO = gO.init;
    gO.init = function(OO) {
      return aO(), zO.call(this, OO)
    };
    let EO = [];
    const PO = uO._setup;

    function xO(OO) {
      uO.ctx && uO.masterGain ? OO() : EO.push(OO)
    }

    function XO() {
      for (; uO._html5AudioPool.length < uO.html5PoolSize;) {
        const OO = new Audio;
        OO._unlocked = !0, uO._releaseHtml5Audio(OO)
      }
      for (const DO of uO._howls)
        if (!DO._webAudio)
          for (const MO of DO._getSoundIds()) {
            var OO;
            const TO = null === (OO = DO._soundById(MO)) || void 0 === OO ? void 0 : OO._node;
            TO && !TO._unlocked && (TO._unlocked = !0, TO.load())
          }
    }
    uO._setup = function() {
      if (null === PO || void 0 === PO || PO.call(this), uO.ctx && uO.masterGain && EO.length > 0) {
        const DO = EO;
        EO = [];
        for (const MO of DO) try {
          MO()
        } catch (OO) {
          console.error("Audio output waiter failed", OO)
        }
      }
    }, (0, IO.m)() && (uO._unlockAudio = () => {
      const OO = uO.ctx;
      if (uO._audioUnlocked || !OO) return;
      uO.autoUnlock = !1;
      const DO = OO.createBuffer(1, 1, 22050);
      uO._scratchBuffer = DO;
      const MO = new AbortController;
      let TO = "afterPaint";
      const SO = () => {
          var TO;
          if (uO._audioUnlocked) return;
          null === (TO = uO._autoResume) || void 0 === TO || TO.call(uO);
          const SO = OO.createBufferSource();
          SO.buffer = DO, SO.connect(OO.destination), SO.start(0), OO.resume().catch((() => {})), SO.onended = () => {
            SO.disconnect(0), uO._audioUnlocked = !0, MO.abort();
            for (const OO of uO._howls) OO._emit("unlock")
          }
        },
        kO = () => {
          XO(), SO()
        },
        aO = DO => {
          if (XO(), "inTap" === TO) {
            if ("running" === OO.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), SO()
          } else "afterPaint" === TO && (TO = "queued", (0, HO.c)(DO.timeStamp, (() => {
            TO = "inTap", SO()
          })))
        };
      for (const HO of ["touchstart", "touchend"]) document.addEventListener(HO, kO, {
        capture: !0,
        signal: MO.signal
      });
      for (const HO of IO.e) document.addEventListener(HO, aO, {
        capture: !0,
        signal: MO.signal
      })
    });
    let pO = 0;
    const wO = null === (TO = uO._autoSuspend) || void 0 === TO ? void 0 : TO.bind(SO.Howler);

    function CO() {
      AO();
      const {
        ctx: OO,
        masterGain: DO
      } = uO;
      return OO && DO ? {
        ctx: OO,
        destination: DO,
        holdAwake: OO => {
          var DO, MO;
          (pO += OO ? 1 : -1, OO) ? null === (DO = uO._autoResume) || void 0 === DO || DO.call(uO): null === (MO = uO._autoSuspend) || void 0 === MO || MO.call(uO)
        },
        sleep: () => {
          var DO;
          if (pO > 0 || "suspending" === uO.state || "running" !== OO.state) return;
          ZO(), null === (DO = uO._autoSuspend) || void 0 === DO || DO.call(uO);
          const MO = uO._suspendTimer;
          if (null === MO || void 0 === MO) return;
          clearTimeout(MO), uO._suspendTimer = null, uO.state = "suspending";
          const TO = () => {
            var OO, DO;
            (uO.state = "suspended", uO._resumeAfterSuspend) && (delete uO._resumeAfterSuspend, null === (OO = uO._autoResume) || void 0 === OO || OO.call(uO), null === (DO = uO._autoSuspend) || void 0 === DO || DO.call(uO))
          };
          OO.suspend().then(TO, TO)
        },
        wake: KO
      } : null
    }

    function ZO() {
      uO._suspendTimer && (clearTimeout(uO._suspendTimer), uO._suspendTimer = null)
    }

    function KO() {
      const OO = uO.ctx;
      if (OO && "running" !== OO.state) {
        if ("suspending" === uO.state) return uO._resumeAfterSuspend = !0, void OO.resume().catch((() => {}));
        ZO(), OO.resume().then(sO, (() => {}))
      }
    }

    function UO() {
      "suspending" !== uO.state ? sO() : uO._resumeAfterSuspend = !0
    }

    function sO() {
      var OO;
      uO.state = "running";
      for (const DO of uO._howls) DO._emit("resume");
      null === (OO = uO._autoSuspend) || void 0 === OO || OO.call(uO)
    }

    function AO() {
      var OO;
      (uO.volume(), uO.ctx && uO.autoUnlock) && (null === (OO = uO._unlockAudio) || void 0 === OO || OO.call(uO))
    }
    wO && (uO._autoSuspend = () => pO > 0 ? SO.Howler : wO()), Promise.all([MO.e(262), MO.e(261)]).then((() => MO(13250))).catch((OO => {
      console.error("Button click sound failed to load", OO)
    }))
  },
  55411: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO,
      e: () => SO
    });
    const TO = ["recording", "freecam", "keyframe"];

    function SO() {
      const OO = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(OO[1]) << 32n | BigInt(OO[0])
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
  },
  66284: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      MESH_TAIL_MS: () => rO,
      PLAY_START_TIMEOUT_MS: () => qO,
      startWasmReplayVideoExport: () => JO
    });
    var TO = MO(2349),
      SO = MO(1804),
      HO = MO(63),
      IO = MO(1348),
      uO = MO.n(IO),
      kO = MO(1940),
      aO = MO(1602),
      QO = MO(96);
    const LO = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      gO = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function zO(OO) {
      return "webm" === OO ? LO : gO
    }

    function EO(OO) {
      for (const DO of OO)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(DO)) return DO;
      return null
    }

    function PO(OO) {
      return null !== EO(zO(OO))
    }
    var xO = MO(1564),
      XO = MO(1386);
    const pO = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function wO() {
      return PO("webm") ? "webm" : PO("mp4") ? "mp4" : "webm"
    }

    function CO(OO) {
      let {
        cards: DO
      } = OO;
      return (0, XO.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: DO.map((OO => (0, XO.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, XO.jsx)(xO.b, {
            level: 2,
            className: uO()("ReplayVideoExportOptionCard", {
              Selected: OO.selected,
              Disabled: OO.disabled
            }),
            onClick: () => {
              OO.disabled || OO.onSelect()
            },
            children: (0, XO.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, XO.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: OO.label
              }), (0, XO.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: OO.description
              })]
            })
          }), OO.disabled && OO.disabledReason && (0, XO.jsx)(xO.b, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: OO.disabledReason
          })]
        }, OO.id)))
      })
    }
    const ZO = (0, HO.memo)((function(OO) {
      let {
        hasPlaybackMark: DO,
        canIncludeUi: MO,
        includeUiDisabledReason: TO,
        selectionRef: SO,
        closePopup: IO
      } = OO;
      const uO = PO("webm") || PO("mp4"),
        [LO, gO] = (0, HO.useState)(wO),
        [zO, EO] = (0, HO.useState)(MO),
        xO = uO && PO(LO);
      if (!uO) {
        const OO = (0, QO.isMobile)() ? "screen recording" : "OBS";
        return (0, XO.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, XO.jsx)(aO.b, {
            children: "Can't export video"
          }), (0, XO.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${OO}.`
          }), (0, XO.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, XO.jsx)(kO.R, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                SO.options = null, IO()
              },
              children: "Close"
            })
          })]
        })
      }
      const ZO = DO ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        KO = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !zO,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            EO(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: zO,
          disabled: !MO,
          disabledReason: TO,
          onSelect: () => {
            EO(!0)
          }
        }],
        UO = pO.map((OO => {
          const DO = PO(OO.id);
          return {
            id: OO.id,
            label: OO.label,
            description: OO.description,
            selected: LO === OO.id,
            disabled: !DO,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              gO(OO.id)
            }
          }
        }));
      return (0, XO.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, XO.jsx)(aO.b, {
          children: "Export video?"
        }), (0, XO.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: ZO
        }), (0, XO.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, XO.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, XO.jsx)(CO, {
            cards: KO
          })]
        }), (0, XO.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, XO.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, XO.jsx)(CO, {
            cards: UO
          })]
        }), (0, XO.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, XO.jsx)(kO.m, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !xO,
            onClick: () => {
              SO.options = {
                format: LO,
                includeUi: MO && zO
              }, IO()
            },
            children: "Export"
          }), (0, XO.jsx)(kO.R, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              SO.options = null, IO()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var KO = MO(38938),
      UO = MO(12899),
      sO = MO(7799),
      AO = MO(7221),
      RO = MO(7215);
    let jO = null;

    function eO() {
      return function() {
        const OO = (0, RO.b)();
        for (const {
            group: DO,
            dataAttr: MO
          }
          of AO.f)
          if (MO && OO[DO]) return !0;
        return !1
      }() ? function() {
        var OO;
        return "function" === typeof(null === (OO = navigator.mediaDevices) || void 0 === OO ? void 0 : OO.getDisplayMedia)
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
    async function yO(OO, DO, MO) {
      return OO ? async function() {
        const OO = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const DO of OO.getAudioTracks()) DO.stop(), OO.removeTrack(DO);
        return OO
      }(): DO().captureStream(Math.max(1, Math.round(MO)))
    }
    var iO = MO(43923);
    let YO = !1;

    function WO(OO) {
      OO.holdInput(!1), (0, iO.g)(!1)
    }
    async function fO(OO) {
      var DO, MO;
      if ((0, iO.d)() || YO) return;
      const HO = OO();
      if (!HO) return;
      if (!(0, KO.h)()) return void SO.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: UO.e.appCantSave.text,
        confirmText: "OK"
      });
      YO = !0;
      let IO = null;
      const uO = HO.playbackMarkInTick,
        {
          canIncludeUi: kO,
          includeUiDisabledReason: aO
        } = eO();
      try {
        IO = await async function(OO) {
          let {
            hasPlaybackMark: DO,
            canIncludeUi: MO,
            includeUiDisabledReason: TO
          } = OO;
          const HO = {
              options: null
            },
            IO = SO.NotificationProvider.showCustomPopup({
              body: OO => (0, XO.jsx)(ZO, {
                hasPlaybackMark: DO,
                canIncludeUi: MO,
                includeUiDisabledReason: TO,
                selectionRef: HO,
                closePopup: OO
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await IO.getResult() ? null : HO.options
        }({
          hasPlaybackMark: null !== uO,
          canIncludeUi: kO,
          includeUiDisabledReason: aO
        })
      } finally {
        YO = !1
      }
      if (!IO) return;
      const QO = null !== (DO = null === (MO = HO.startFailure) || void 0 === MO ? void 0 : MO.call(HO)) && void 0 !== DO ? DO : null;
      if (null !== QO) return void SO.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: QO
      });
      if (! function(OO) {
          return !(0, iO.d)() && ((0, iO.g)(!0), OO.holdInput(!0), !0)
        }(HO)) return;
      let LO = null;
      try {
        LO = await yO(IO.includeUi, (() => HO.canvas()), HO.Sg)
      } catch (RO) {
        return console.error("Failed to create video stream for export", RO), WO(HO), void SO.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: RO instanceof Error ? RO.message : "Could not start capture."
        })
      }
      let gO = null;
      const PO = [];
      let xO = null,
        pO = null;
      try {
        var wO, CO, AO;
        gO = HO.playbackSpeed(), HO.closeViewer(), HO.setPlaybackSpeed(1), HO.pause(), HO.seekToTick(null !== uO && void 0 !== uO ? uO : 0);
        const OO = await async function() {
          const OO = sO.Howler.masterGain;
          if (!sO.Howler.ctx || !OO) return null;
          await sO.Howler.ctx.resume();
          const DO = sO.Howler.ctx.createMediaStreamDestination();
          OO.connect(DO), jO = DO;
          const [MO] = DO.stream.getAudioTracks();
          return null !== MO && void 0 !== MO ? MO : null
        }();
        pO = new MediaStream;
        for (const TO of LO.getVideoTracks()) pO.addTrack(TO);
        OO && pO.addTrack(OO);
        const DO = function(OO) {
          const DO = EO(zO(OO));
          if (!DO) throw new Error(`No MediaRecorder mime type available for ${OO}`);
          return DO
        }(IO.format);
        xO = new MediaRecorder(pO, {
          mimeType: DO,
          videoBitsPerSecond: 8e6
        }), xO.ondataavailable = OO => {
          OO.data.size > 0 && PO.push(OO.data)
        };
        const MO = new Promise((OO => {
          xO.onstop = () => {
            OO()
          }
        }));
        await (null === (wO = HO.seekSettled) || void 0 === wO ? void 0 : wO.call(HO));
        const [kO] = LO.getVideoTracks();
        xO.start(250), HO.play();
        const aO = await
        function(OO, DO, MO) {
          return new Promise((TO => {
            let SO = !1;
            const HO = OO => {
                SO || (SO = !0, uO(), DO.removeEventListener("ended", IO), TO(OO))
              },
              IO = () => {
                HO("captureLost")
              },
              uO = OO.watchPlayback((() => {
                OO.isPlaying() || HO("completed")
              }));
            DO.addEventListener("ended", IO), MO.onerror = () => {
              HO("recorderError")
            }, "ended" !== DO.readyState ? OO.isPlaying() || HO("completed") : HO("captureLost")
          }))
        }(HO, kO, xO);
        if (HO.pause(), "inactive" !== xO.state && xO.stop(), await MO, "captureLost" === aO) return void SO.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === aO) return void SO.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const QO = null !== (CO = null === (AO = HO.playbackFailure) || void 0 === AO ? void 0 : AO.call(HO)) && void 0 !== CO ? CO : null;
        if (null !== QO) return void SO.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${QO} Nothing was saved.`
        });
        const XO = new Blob(PO, {
          type: DO
        });
        XO.size > 0 ? (0, TO.d)(XO, function(OO, DO) {
          const MO = function(OO) {
            return "mp4" === OO ? "mp4" : "webm"
          }(DO);
          if (OO) return `${OO.replace(/\.bloxdreplay$/i,"")}.${MO}`;
          return `bloxd-replay-${Date.now()}.${MO}`
        }(HO.fileName(), IO.format)) : SO.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (RO) {
        console.error("Replay video export failed", RO), SO.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: RO instanceof Error ? RO.message : "Something went wrong while exporting."
        })
      } finally {
        if (xO && "inactive" !== xO.state) try {
          xO.stop()
        } catch (RO) {
          console.error("Failed to stop MediaRecorder", RO)
        }! function() {
          const OO = sO.Howler.masterGain;
          if (jO && OO) {
            try {
              OO.disconnect(jO)
            } catch (RO) {
              console.error("Failed to disconnect Howler export tee", RO)
            }
            jO = null
          } else jO = null
        }();
        for (const OO of LO.getTracks()) OO.stop();
        if (pO)
          for (const OO of pO.getTracks()) OO.stop();
        null !== gO && HO.setPlaybackSpeed(gO), HO.pause(), WO(HO), HO.reopenViewer()
      }
    }
    var NO = MO(66290),
      lO = MO(7734),
      dO = MO(4215);
    const qO = NO.HOLD_TIMEOUT_MS + 5e3,
      hO = 50,
      rO = 200;

    function cO(OO) {
      var DO;
      return (null === (DO = OO.view) || void 0 === DO ? void 0 : DO.state) === lO.jd.Cropping || OO.held.includes("crop")
    }

    function JO(OO) {
      return fO((() => function(OO) {
        var DO, MO, TO, SO, HO, IO;
        const uO = OO.viewer(),
          kO = null !== (DO = null === uO || void 0 === uO ? void 0 : uO.view) && void 0 !== DO ? DO : null,
          aO = OO.canvas();
        if (!uO || !kO || kO.state === lO.jd.None || 0 === kO.totalTicks || !aO || cO(uO)) return null;
        const QO = null !== (MO = OO.now) && void 0 !== MO ? MO : () => performance.now(),
          LO = uO.id,
          gO = () => {
            const DO = OO.viewer();
            return DO === uO && DO.id === LO && DO.isOpen ? DO : null
          },
          zO = Math.min(null !== (TO = null === (SO = kO.mark) || void 0 === SO ? void 0 : SO.outTick) && void 0 !== TO ? TO : 1 / 0, kO.totalTicks - 1);
        let EO = null,
          PO = !1;
        const xO = () => {
          var OO, DO;
          return (null === (OO = gO()) || void 0 === OO || null === (DO = OO.view) || void 0 === DO ? void 0 : DO.state) === lO.jd.Playing
        };
        return {
          Sg: lO.zd,
          playbackMarkInTick: null !== (HO = null === (IO = kO.mark) || void 0 === IO ? void 0 : IO.inTick) && void 0 !== HO ? HO : null,
          startFailure: () => {
            const OO = gO();
            return null === OO ? "Another replay opened. Export it again from there." : cO(OO) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var OO, DO;
            return null !== (OO = null === (DO = gO()) || void 0 === DO ? void 0 : DO.fileName) && void 0 !== OO ? OO : null
          },
          playbackSpeed: () => {
            var OO, DO, MO;
            return null !== (OO = null === (DO = gO()) || void 0 === DO || null === (MO = DO.view) || void 0 === MO ? void 0 : MO.speed) && void 0 !== OO ? OO : 1
          },
          setPlaybackSpeed: OO => {
            var DO;
            null === (DO = gO()) || void 0 === DO || DO.setSpeed(OO)
          },
          play: () => {
            var OO;
            PO = !1, EO = QO(), null === (OO = gO()) || void 0 === OO || OO.play()
          },
          pause: () => {
            var OO;
            null === (OO = gO()) || void 0 === OO || OO.pause()
          },
          seekToTick: OO => {
            var DO;
            null === (DO = gO()) || void 0 === DO || DO.seek(OO, !0)
          },
          seekSettled: () => new Promise((OO => {
            const DO = setInterval((() => {
              const MO = gO();
              null === MO ? (clearInterval(DO), OO()) : MO.held.includes("seek") || (clearInterval(DO), setTimeout(OO, rO))
            }), hO)
          })),
          isPlaying: () => {
            var OO, DO, MO;
            return null !== EO && null !== gO() && (!!xO() || !PO && (null !== (OO = null === (DO = gO()) || void 0 === DO || null === (MO = DO.view) || void 0 === MO ? void 0 : MO.fL) && void 0 !== OO ? OO : 0) < zO && QO() - EO < qO)
          },
          watchPlayback: DO => {
            const MO = OO.watchViewer((() => {
                PO ||= null !== EO && xO(), DO()
              })),
              TO = setTimeout(DO, qO + 1);
            return () => {
              clearTimeout(TO), MO()
            }
          },
          playbackFailure: () => {
            var OO, DO;
            const MO = gO();
            return null === MO ? "The replay closed before the video finished." : (null !== (OO = null === (DO = MO.view) || void 0 === DO ? void 0 : DO.fL) && void 0 !== OO ? OO : 0) >= zO ? null : PO ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => aO,
          closeViewer: () => {
            OO.requestViewer("close")
          },
          reopenViewer: () => {
            OO.requestViewer("open")
          },
          holdInput: dO.d
        }
      }(OO)))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);