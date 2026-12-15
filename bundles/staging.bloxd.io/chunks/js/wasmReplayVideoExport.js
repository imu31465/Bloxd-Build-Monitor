export const id = 91;
export const ids = [83, 91, 127];
export const modules = {
  38027: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      h: () => nO,
      j: () => BO,
      k: () => HO,
      l: () => dO
    });
    var kO = EO(92),
      LO = EO(2175);
    const zO = ".bloxdreplay",
      nO = "application/octet-stream";

    function dO() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${zO}`
    }

    function BO() {
      return !(0, kO.isMobileApp)()
    }

    function HO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dO();
      return (0, LO.e)(new Blob([OO], {
        type: nO
      }), yO), yO
    }
  },
  41655: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => hO,
      h: () => VO
    });
    var kO = EO(692),
      LO = EO(32),
      zO = EO(11939);
    const nO = "replayFileKeptForReload",
      dO = "replayFileKeptForReloadAt",
      BO = "replayFileKeptForReloadTab",
      HO = 3e5,
      QO = 5e3;
    async function hO(OO, yO) {
      const EO = Date.now(),
        zO = {
          at: EO,
          bytes: OO,
          source: yO
        },
        HO = await Promise.race([(async () => await LO.g.setItem(dO, EO) && LO.g.setItem(nO, zO))(), (0, kO.I)(QO).then((() => !1))]);
      HO || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const hO = {
        at: EO,
        hh: HO
      };
      LO.k.setItem(BO, hO)
    }
    async function VO() {
      var OO;
      const yO = LO.k.getItem(BO);
      null !== yO && LO.k.removeItem(BO);
      const EO = Date.now(),
        kO = await LO.g.getItem(dO),
        QO = null !== yO && EO - yO.at <= HO,
        hO = null !== yO && kO === yO.at;
      let VO = null;
      if (null !== kO && (hO || ("number" !== typeof kO || EO - kO > HO)) && (VO = QO && hO && yO.hh ? await LO.g.getItem(nO) : null, await Promise.all([LO.g.removeItem(dO), LO.g.removeItem(nO)])), !QO) return null;
      if ((null === (OO = VO) || void 0 === OO ? void 0 : OO.at) !== yO.at) throw new Error(zO.c.replayNotKept.text);
      return {
        bytes: VO.bytes,
        source: VO.source
      }
    }
  },
  41651: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      e: () => zO,
      f: () => LO
    });
    const kO = [9];

    function LO(OO) {
      return kO.includes(OO)
    }

    function zO(OO) {
      return null !== OO && OO >= 3 && OO < kO[0]
    }
  },
  11939: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      f: () => HO,
      i: () => QO,
      k: () => BO
    });
    var kO = EO(24);
    const LO = 1500,
      zO = 1e3,
      nO = {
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
      dO = new Set(Object.values(nO).filter((OO => "Error" === OO.type)).map((OO => OO.text)));

    function BO(OO) {
      return OO instanceof Error && dO.has(OO.message) ? OO.message : void 0
    }

    function HO(OO) {
      kO.l.Bh("hideBottomMessage", OO.text)
    }

    function QO(OO) {
      var yO;
      const EO = null !== (yO = OO.timeoutMs) && void 0 !== yO ? yO : "Error" === OO.type ? LO : zO;
      kO.l.Bh("showBottomMessage", {
        message: OO.text,
        timeoutLength: EO,
        type: OO.type
      })
    }
  },
  7338: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      Howl: () => LO.Howl,
      Howler: () => LO.Howler,
      howlerOutput: () => BO,
      howlerResumed: () => fO,
      musicOutput: () => KO,
      readyAudioContext: () => ZO,
      resumeHowler: () => FO,
      whenAudioOutput: () => bO
    });
    var kO, LO = EO(7344),
      zO = EO(5947),
      nO = EO(6713);
    const dO = LO.Howler,
      BO = dO;

    function HO() {
      var OO, yO;
      if (dO.ctx || !dO.usingWebAudio || "undefined" === typeof AudioContext || !(0, nO.n)()) return;
      const EO = navigator.audioSession;
      let kO;
      "auto" === (null === EO || void 0 === EO ? void 0 : EO.type) && (EO.type = "ambient");
      try {
        kO = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const LO = kO.createGain();
      LO.gain.setValueAtTime(dO._muted ? 0 : null !== (OO = dO._volume) && void 0 !== OO ? OO : 1, kO.currentTime), LO.connect(kO.destination), dO.ctx = kO, dO.masterGain = LO, null === (yO = dO._setup) || void 0 === yO || yO.call(dO)
    }
    dO._mobileUnloaded = !0;
    const QO = dO.volume.bind(LO.Howler);
    dO.volume = function() {
      return HO(), QO(...arguments)
    };
    const hO = dO.mute.bind(LO.Howler);
    dO.mute = OO => (HO(), hO(OO));
    const VO = LO.Howl.prototype,
      tO = VO.init;
    VO.init = function(OO) {
      return HO(), tO.call(this, OO)
    };
    let gO = [];
    const wO = dO._setup;

    function bO(OO) {
      dO.ctx && dO.masterGain ? OO() : gO.push(OO)
    }

    function DO() {
      for (; dO._html5AudioPool.length < dO.html5PoolSize;) {
        const OO = new Audio;
        OO._unlocked = !0, dO._releaseHtml5Audio(OO)
      }
      for (const yO of dO._howls)
        if (!yO._webAudio)
          for (const EO of yO._getSoundIds()) {
            var OO;
            const kO = null === (OO = yO._soundById(EO)) || void 0 === OO ? void 0 : OO._node;
            kO && !kO._unlocked && (kO._unlocked = !0, kO.load())
          }
    }
    dO._setup = function() {
      if (null === wO || void 0 === wO || wO.call(this), dO.ctx && dO.masterGain && gO.length > 0) {
        const yO = gO;
        gO = [];
        for (const EO of yO) try {
          EO()
        } catch (OO) {
          console.error("Audio output waiter failed", OO)
        }
      }
    }, (0, nO.n)() && (dO._unlockAudio = () => {
      const OO = dO.ctx;
      if (dO._audioUnlocked || !OO) return;
      dO.autoUnlock = !1;
      const yO = OO.createBuffer(1, 1, 22050);
      dO._scratchBuffer = yO;
      const EO = new AbortController;
      let kO = "afterPaint";
      const LO = () => {
          var kO;
          if (dO._audioUnlocked) return;
          null === (kO = dO._autoResume) || void 0 === kO || kO.call(dO);
          const LO = OO.createBufferSource();
          LO.buffer = yO, LO.connect(OO.destination), LO.start(0), OO.resume().catch((() => {})), LO.onended = () => {
            LO.disconnect(0), dO._audioUnlocked = !0, EO.abort();
            for (const OO of dO._howls) OO._emit("unlock")
          }
        },
        BO = () => {
          DO(), LO()
        },
        HO = yO => {
          if (DO(), "inTap" === kO) {
            if ("running" === OO.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), LO()
          } else "afterPaint" === kO && (kO = "queued", (0, zO.b)(yO.timeStamp, (() => {
            kO = "inTap", LO()
          })))
        };
      for (const zO of ["touchstart", "touchend"]) document.addEventListener(zO, BO, {
        capture: !0,
        signal: EO.signal
      });
      for (const zO of nO.e) document.addEventListener(zO, HO, {
        capture: !0,
        signal: EO.signal
      })
    });
    let UO = 0;
    const RO = null === (kO = dO._autoSuspend) || void 0 === kO ? void 0 : kO.bind(LO.Howler);

    function KO() {
      ZO();
      const {
        ctx: OO,
        masterGain: yO
      } = dO;
      return OO && yO ? {
        ctx: OO,
        destination: yO,
        holdAwake: OO => {
          var yO, EO;
          (UO += OO ? 1 : -1, OO) ? null === (yO = dO._autoResume) || void 0 === yO || yO.call(dO): null === (EO = dO._autoSuspend) || void 0 === EO || EO.call(dO)
        },
        sleep: () => {
          var yO;
          if (UO > 0 || "suspending" === dO.state || "running" !== OO.state) return;
          cO(), null === (yO = dO._autoSuspend) || void 0 === yO || yO.call(dO);
          const EO = dO._suspendTimer;
          if (null === EO || void 0 === EO) return;
          clearTimeout(EO), dO._suspendTimer = null, dO.state = "suspending";
          const kO = () => {
            var OO, yO;
            (dO.state = "suspended", dO._resumeAfterSuspend) && (delete dO._resumeAfterSuspend, null === (OO = dO._autoResume) || void 0 === OO || OO.call(dO), null === (yO = dO._autoSuspend) || void 0 === yO || yO.call(dO))
          };
          OO.suspend().then(kO, kO)
        },
        wake: FO
      } : null
    }

    function cO() {
      dO._suspendTimer && (clearTimeout(dO._suspendTimer), dO._suspendTimer = null)
    }

    function FO() {
      const OO = dO.ctx;
      if (OO && "running" !== OO.state) {
        if ("suspending" === dO.state) return dO._resumeAfterSuspend = !0, void OO.resume().catch((() => {}));
        cO(), OO.resume().then(GO, (() => {}))
      }
    }

    function fO() {
      "suspending" !== dO.state ? GO() : dO._resumeAfterSuspend = !0
    }

    function GO() {
      var OO;
      dO.state = "running";
      for (const yO of dO._howls) yO._emit("resume");
      null === (OO = dO._autoSuspend) || void 0 === OO || OO.call(dO)
    }

    function ZO() {
      var OO;
      (dO.volume(), dO.ctx && dO.autoUnlock) && (null === (OO = dO._unlockAudio) || void 0 === OO || OO.call(dO))
    }
    RO && (dO._autoSuspend = () => UO > 0 ? LO.Howler : RO()), Promise.all([EO.e(241), EO.e(240)]).then((() => EO(12267))).catch((OO => {
      console.error("Button click sound failed to load", OO)
    }))
  },
  53999: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      f: () => LO
    });
    const kO = ["recording", "freecam", "keyframe"];

    function LO() {
      const OO = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(OO[1]) << 32n | BigInt(OO[0])
    }
  },
  64987: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      HOLD_TIMEOUT_MS: () => HO,
      ReplayViewer: () => hO
    });
    var kO = EO(11939),
      LO = EO(41655),
      zO = EO(41651),
      nO = EO(6723),
      dO = EO(7266),
      BO = EO(53999);
    const HO = 1e4,
      QO = new Set(["fV"]);
    class hO {
      constructor(OO) {
        var yO;
        this.deps = OO, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (yO = OO.now) && void 0 !== yO ? yO : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== dO.sd.None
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
        return this.cropping ? kO.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(OO, yO) {
        var EO, zO, nO, BO;
        const {
          client: HO
        } = this.deps;
        if (!this.playback) {
          if (!HO.setPlayback(!0)) throw new Error(kO.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const QO = this.epoch;
        let hO;
        try {
          var VO;
          hO = await HO.open(OO, (() => (0, LO.d)(OO, yO)), null !== (VO = yO.followEntityId) && void 0 !== VO ? VO : null)
        } finally {
          this.loadingOpens--
        }
        if (QO !== this.epoch && "reloading" !== hO) throw new Error(kO.c.coreStopped.text);
        if ("opening" !== hO) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const OO = function(OO) {
            switch (OO) {
              case "reloading":
                return null;
              case "stopped":
              case dO.id.ModuleTrap:
                return kO.c.coreStopped;
              case dO.id.ModuleLoad:
                return kO.c.viewerLoadFailed;
              case dO.id.TooLarge:
                return kO.c.cantOpen
            }
          }(hO);
          if (null === OO) return;
          throw new Error(OO.text)
        }
        return this.rejectSave(new Error(kO.c.saveClosed.text)), this.fileName = null !== (EO = null !== (zO = yO.fileName) && void 0 !== zO ? zO : null === (nO = yO.fileHandle) || void 0 === nO ? void 0 : nO.name) && void 0 !== EO ? EO : null, this.fileHandle = null !== (BO = yO.fileHandle) && void 0 !== BO ? BO : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((OO, yO) => {
          this.pendingOpen = {
            resolve: OO,
            reject: yO
          }
        }))
      }
      play() {
        this.holds.has("fV") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("fV")
      }
      seek(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const EO = this.lastView;
        null !== EO && (yO || OO < EO.xh) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(OO, yO)
      }
      setSpeed(OO) {
        this.deps.client.setSpeed(OO)
      }
      setCameraMode(OO) {
        this.deps.client.setCameraMode(OO)
      }
      cycleCameraMode() {
        const OO = this.lastView;
        null !== OO && OO.state !== dO.sd.None && this.setCameraMode(BO.d[(BO.d.indexOf(OO.cameraMode) + 1) % BO.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(OO) {
        this.edited(this.deps.client.setKeyframe(OO))
      }
      moveKeyframe(OO, yO) {
        this.edited(this.deps.client.moveKeyframe(OO, yO))
      }
      deleteKeyframes(OO, yO) {
        this.edited(this.deps.client.deleteKeyframes(OO, yO))
      }
      setMark(OO) {
        this.edited(this.deps.client.setMark(OO))
      }
      crop(OO, yO) {
        return !(yO <= OO) && (null !== this.pendingSave ? (this.deps.notify(kO.c.saveBusy), !1) : !!this.deps.client.crop(OO, yO) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(kO.c.saveBusy.text)) : new Promise(((OO, yO) => {
          const EO = {
            resolve: OO,
            reject: yO
          };
          this.pendingSave = EO, this.editsAtSave = this.edits, this.deps.client.save((0, BO.f)()).then((OO => {
            this.pendingSave === EO && this.saveStarted(OO)
          }), (OO => {
            this.pendingSave === EO && this.rejectSave(OO instanceof Error ? OO : new Error(String(OO)))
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
      markSaved(OO, yO) {
        var EO, kO;
        this.fileHandle = OO, this.fileName = null !== (EO = null !== (kO = null === OO || void 0 === OO ? void 0 : OO.name) && void 0 !== kO ? kO : yO) && void 0 !== EO ? EO : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(kO.c.coreStopped.text)), this.rejectSave(new Error(kO.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var OO, yO, EO;
        const kO = this.deps.client.view(),
          LO = kO !== this.lastView;
        this.lastView = kO, this.opening && null !== kO && kO.state !== dO.sd.None && kO.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, nO.g)()), this.cropAsked ? (this.cropAsked = !1, null !== kO && kO.state === dO.sd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== kO && kO.state !== dO.sd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const zO = 0 === this.settleFrames && 0 === (null !== (OO = null === (yO = (EO = this.deps).meshPending) || void 0 === yO ? void 0 : yO.call(EO)) && void 0 !== OO ? OO : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && zO && this.release("opening"), this.holds.has("seek") && zO && this.release("seek"), this.holds.has("crop") && !this.cropRunning && zO && this.release("crop");
        const BO = this.now();
        for (const [nO, dO] of this.holds) !QO.has(nO) && BO - dO >= HO && this.release(nO);
        this.saveRefused && !this.cropping && this.saveFailed(!1), LO && this.deps.onChange()
      }
      cropped() {
        (0, nO.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(OO) {
        switch (OO.reason) {
          case dO.id.TooLarge:
            break;
          case dO.id.Open:
          case dO.id.NothingStaged: {
            this.opening = !1, this.release("opening");
            const yO = (0, zO.e)(OO.version) ? kO.c.replayTooOld : kO.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(yO), this.settleOpen(new Error(yO.text));
            break
          }
          case dO.id.Crop:
            if (OO.code === dO.hd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(kO.c.cropFailed);
            break;
          case dO.id.ModuleTrap:
          case dO.id.ModuleLoad:
          case dO.id.Port:
            this.moduleEnded(OO.reason === dO.id.ModuleTrap ? kO.c.coreStopped : kO.c.cantOpen);
            break;
          case dO.id.NotLive:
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
        const yO = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === yO || void 0 === yO || yO.resolve(OO)
      }
      saveFailed(OO) {
        this.rejectSave(new Error(OO ? kO.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(OO) {
        OO && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(kO.c.cropBusy.text)) : this.deps.notify(kO.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(OO) {
        const yO = this.pendingOpen;
        this.pendingOpen = null, null === OO ? null === yO || void 0 === yO || yO.resolve() : null === yO || void 0 === yO || yO.reject(OO)
      }
      rejectSave(OO) {
        const yO = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === yO || void 0 === yO || yO.reject(OO)
      }
      hold(OO) {
        const yO = 0 === this.holds.size;
        this.holds.set(OO, this.now()), yO && this.deps.setHoldDraws(!0)
      }
      release(OO) {
        this.holds.delete(OO) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  64985: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      MESH_TAIL_MS: () => NO,
      PLAY_START_TIMEOUT_MS: () => qO,
      startWasmReplayVideoExport: () => YO
    });
    var kO = EO(2175),
      LO = EO(1631),
      zO = EO(58),
      nO = EO(1230),
      dO = EO.n(nO),
      BO = EO(1768),
      HO = EO(1461),
      QO = EO(92);
    const hO = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      VO = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function tO(OO) {
      return "webm" === OO ? hO : VO
    }

    function gO(OO) {
      for (const yO of OO)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(yO)) return yO;
      return null
    }

    function wO(OO) {
      return null !== gO(tO(OO))
    }
    var bO = EO(1431),
      DO = EO(1265);
    const UO = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function RO() {
      return wO("webm") ? "webm" : wO("mp4") ? "mp4" : "webm"
    }

    function KO(OO) {
      let {
        cards: yO
      } = OO;
      return (0, DO.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: yO.map((OO => (0, DO.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, DO.jsx)(bO.b, {
            level: 2,
            className: dO()("ReplayVideoExportOptionCard", {
              Selected: OO.selected,
              Disabled: OO.disabled
            }),
            onClick: () => {
              OO.disabled || OO.onSelect()
            },
            children: (0, DO.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, DO.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: OO.label
              }), (0, DO.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: OO.description
              })]
            })
          }), OO.disabled && OO.disabledReason && (0, DO.jsx)(bO.b, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: OO.disabledReason
          })]
        }, OO.id)))
      })
    }
    const cO = (0, zO.memo)((function(OO) {
      let {
        hasPlaybackMark: yO,
        canIncludeUi: EO,
        includeUiDisabledReason: kO,
        selectionRef: LO,
        closePopup: nO
      } = OO;
      const dO = wO("webm") || wO("mp4"),
        [hO, VO] = (0, zO.useState)(RO),
        [tO, gO] = (0, zO.useState)(EO),
        bO = dO && wO(hO);
      if (!dO) {
        const OO = (0, QO.isMobile)() ? "screen recording" : "OBS";
        return (0, DO.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, DO.jsx)(HO.c, {
            children: "Can't export video"
          }), (0, DO.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${OO}.`
          }), (0, DO.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, DO.jsx)(BO.N, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                LO.options = null, nO()
              },
              children: "Close"
            })
          })]
        })
      }
      const cO = yO ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        FO = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !tO,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            gO(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: tO,
          disabled: !EO,
          disabledReason: kO,
          onSelect: () => {
            gO(!0)
          }
        }],
        fO = UO.map((OO => {
          const yO = wO(OO.id);
          return {
            id: OO.id,
            label: OO.label,
            description: OO.description,
            selected: hO === OO.id,
            disabled: !yO,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              VO(OO.id)
            }
          }
        }));
      return (0, DO.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, DO.jsx)(HO.c, {
          children: "Export video?"
        }), (0, DO.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: cO
        }), (0, DO.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, DO.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, DO.jsx)(KO, {
            cards: FO
          })]
        }), (0, DO.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, DO.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, DO.jsx)(KO, {
            cards: fO
          })]
        }), (0, DO.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, DO.jsx)(BO.j, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !bO,
            onClick: () => {
              LO.options = {
                format: hO,
                includeUi: EO && tO
              }, nO()
            },
            children: "Export"
          }), (0, DO.jsx)(BO.N, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              LO.options = null, nO()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var FO = EO(38027),
      fO = EO(11939),
      GO = EO(7338),
      ZO = EO(6726),
      vO = EO(6723);
    let JO = null;

    function pO() {
      return function() {
        const OO = (0, vO.e)();
        for (const {
            group: yO,
            dataAttr: EO
          }
          of ZO.f)
          if (EO && OO[yO]) return !0;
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
    async function mO(OO, yO, EO) {
      return OO ? async function() {
        const OO = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const yO of OO.getAudioTracks()) yO.stop(), OO.removeTrack(yO);
        return OO
      }(): yO().captureStream(Math.max(1, Math.round(EO)))
    }
    var jO = EO(42955);
    let sO = !1;

    function oO(OO) {
      OO.holdInput(!1), (0, jO.c)(!1)
    }
    async function iO(OO) {
      var yO, EO;
      if ((0, jO.b)() || sO) return;
      const zO = OO();
      if (!zO) return;
      if (!(0, FO.j)()) return void LO.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: fO.c.appCantSave.text,
        confirmText: "OK"
      });
      sO = !0;
      let nO = null;
      const dO = zO.playbackMarkInTick,
        {
          canIncludeUi: BO,
          includeUiDisabledReason: HO
        } = pO();
      try {
        nO = await async function(OO) {
          let {
            hasPlaybackMark: yO,
            canIncludeUi: EO,
            includeUiDisabledReason: kO
          } = OO;
          const zO = {
              options: null
            },
            nO = LO.NotificationProvider.showCustomPopup({
              body: OO => (0, DO.jsx)(cO, {
                hasPlaybackMark: yO,
                canIncludeUi: EO,
                includeUiDisabledReason: kO,
                selectionRef: zO,
                closePopup: OO
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await nO.getResult() ? null : zO.options
        }({
          hasPlaybackMark: null !== dO,
          canIncludeUi: BO,
          includeUiDisabledReason: HO
        })
      } finally {
        sO = !1
      }
      if (!nO) return;
      const QO = null !== (yO = null === (EO = zO.startFailure) || void 0 === EO ? void 0 : EO.call(zO)) && void 0 !== yO ? yO : null;
      if (null !== QO) return void LO.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: QO
      });
      if (! function(OO) {
          return !(0, jO.b)() && ((0, jO.c)(!0), OO.holdInput(!0), !0)
        }(zO)) return;
      let hO = null;
      try {
        hO = await mO(nO.includeUi, (() => zO.canvas()), zO.QV)
      } catch (vO) {
        return console.error("Failed to create video stream for export", vO), oO(zO), void LO.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: vO instanceof Error ? vO.message : "Could not start capture."
        })
      }
      let VO = null;
      const wO = [];
      let bO = null,
        UO = null;
      try {
        var RO, KO, ZO;
        VO = zO.playbackSpeed(), zO.closeViewer(), zO.setPlaybackSpeed(1), zO.pause(), zO.seekToTick(null !== dO && void 0 !== dO ? dO : 0);
        const OO = await async function() {
          const OO = GO.Howler.masterGain;
          if (!GO.Howler.ctx || !OO) return null;
          await GO.Howler.ctx.resume();
          const yO = GO.Howler.ctx.createMediaStreamDestination();
          OO.connect(yO), JO = yO;
          const [EO] = yO.stream.getAudioTracks();
          return null !== EO && void 0 !== EO ? EO : null
        }();
        UO = new MediaStream;
        for (const kO of hO.getVideoTracks()) UO.addTrack(kO);
        OO && UO.addTrack(OO);
        const yO = function(OO) {
          const yO = gO(tO(OO));
          if (!yO) throw new Error(`No MediaRecorder mime type available for ${OO}`);
          return yO
        }(nO.format);
        bO = new MediaRecorder(UO, {
          mimeType: yO,
          videoBitsPerSecond: 8e6
        }), bO.ondataavailable = OO => {
          OO.data.size > 0 && wO.push(OO.data)
        };
        const EO = new Promise((OO => {
          bO.onstop = () => {
            OO()
          }
        }));
        await (null === (RO = zO.seekSettled) || void 0 === RO ? void 0 : RO.call(zO));
        const [BO] = hO.getVideoTracks();
        bO.start(250), zO.play();
        const HO = await
        function(OO, yO, EO) {
          return new Promise((kO => {
            let LO = !1;
            const zO = OO => {
                LO || (LO = !0, dO(), yO.removeEventListener("ended", nO), kO(OO))
              },
              nO = () => {
                zO("captureLost")
              },
              dO = OO.watchPlayback((() => {
                OO.isPlaying() || zO("completed")
              }));
            yO.addEventListener("ended", nO), EO.onerror = () => {
              zO("recorderError")
            }, "ended" !== yO.readyState ? OO.isPlaying() || zO("completed") : zO("captureLost")
          }))
        }(zO, BO, bO);
        if (zO.pause(), "inactive" !== bO.state && bO.stop(), await EO, "captureLost" === HO) return void LO.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === HO) return void LO.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const QO = null !== (KO = null === (ZO = zO.playbackFailure) || void 0 === ZO ? void 0 : ZO.call(zO)) && void 0 !== KO ? KO : null;
        if (null !== QO) return void LO.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${QO} Nothing was saved.`
        });
        const DO = new Blob(wO, {
          type: yO
        });
        DO.size > 0 ? (0, kO.e)(DO, function(OO, yO) {
          const EO = function(OO) {
            return "mp4" === OO ? "mp4" : "webm"
          }(yO);
          if (OO) return `${OO.replace(/\.bloxdreplay$/i,"")}.${EO}`;
          return `bloxd-replay-${Date.now()}.${EO}`
        }(zO.fileName(), nO.format)) : LO.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (vO) {
        console.error("Replay video export failed", vO), LO.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: vO instanceof Error ? vO.message : "Something went wrong while exporting."
        })
      } finally {
        if (bO && "inactive" !== bO.state) try {
          bO.stop()
        } catch (vO) {
          console.error("Failed to stop MediaRecorder", vO)
        }! function() {
          const OO = GO.Howler.masterGain;
          if (JO && OO) {
            try {
              OO.disconnect(JO)
            } catch (vO) {
              console.error("Failed to disconnect Howler export tee", vO)
            }
            JO = null
          } else JO = null
        }();
        for (const OO of hO.getTracks()) OO.stop();
        if (UO)
          for (const OO of UO.getTracks()) OO.stop();
        null !== VO && zO.setPlaybackSpeed(VO), zO.pause(), oO(zO), zO.reopenViewer()
      }
    }
    var lO = EO(64987),
      TO = EO(7266),
      uO = EO(4054);
    const qO = lO.HOLD_TIMEOUT_MS + 5e3,
      xO = 50,
      NO = 200;

    function IO(OO) {
      var yO;
      return (null === (yO = OO.view) || void 0 === yO ? void 0 : yO.state) === TO.sd.Cropping || OO.held.includes("crop")
    }

    function YO(OO) {
      return iO((() => function(OO) {
        var yO, EO, kO, LO, zO, nO;
        const dO = OO.viewer(),
          BO = null !== (yO = null === dO || void 0 === dO ? void 0 : dO.view) && void 0 !== yO ? yO : null,
          HO = OO.canvas();
        if (!dO || !BO || BO.state === TO.sd.None || 0 === BO.totalTicks || !HO || IO(dO)) return null;
        const QO = null !== (EO = OO.now) && void 0 !== EO ? EO : () => performance.now(),
          hO = dO.id,
          VO = () => {
            const yO = OO.viewer();
            return yO === dO && yO.id === hO && yO.isOpen ? yO : null
          },
          tO = Math.min(null !== (kO = null === (LO = BO.mark) || void 0 === LO ? void 0 : LO.outTick) && void 0 !== kO ? kO : 1 / 0, BO.totalTicks - 1);
        let gO = null,
          wO = !1;
        const bO = () => {
          var OO, yO;
          return (null === (OO = VO()) || void 0 === OO || null === (yO = OO.view) || void 0 === yO ? void 0 : yO.state) === TO.sd.Playing
        };
        return {
          QV: TO.Ld,
          playbackMarkInTick: null !== (zO = null === (nO = BO.mark) || void 0 === nO ? void 0 : nO.inTick) && void 0 !== zO ? zO : null,
          startFailure: () => {
            const OO = VO();
            return null === OO ? "Another replay opened. Export it again from there." : IO(OO) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var OO, yO;
            return null !== (OO = null === (yO = VO()) || void 0 === yO ? void 0 : yO.fileName) && void 0 !== OO ? OO : null
          },
          playbackSpeed: () => {
            var OO, yO, EO;
            return null !== (OO = null === (yO = VO()) || void 0 === yO || null === (EO = yO.view) || void 0 === EO ? void 0 : EO.speed) && void 0 !== OO ? OO : 1
          },
          setPlaybackSpeed: OO => {
            var yO;
            null === (yO = VO()) || void 0 === yO || yO.setSpeed(OO)
          },
          play: () => {
            var OO;
            wO = !1, gO = QO(), null === (OO = VO()) || void 0 === OO || OO.play()
          },
          pause: () => {
            var OO;
            null === (OO = VO()) || void 0 === OO || OO.pause()
          },
          seekToTick: OO => {
            var yO;
            null === (yO = VO()) || void 0 === yO || yO.seek(OO, !0)
          },
          seekSettled: () => new Promise((OO => {
            const yO = setInterval((() => {
              const EO = VO();
              null === EO ? (clearInterval(yO), OO()) : EO.held.includes("seek") || (clearInterval(yO), setTimeout(OO, NO))
            }), xO)
          })),
          isPlaying: () => {
            var OO, yO, EO;
            return null !== gO && null !== VO() && (!!bO() || !wO && (null !== (OO = null === (yO = VO()) || void 0 === yO || null === (EO = yO.view) || void 0 === EO ? void 0 : EO.xh) && void 0 !== OO ? OO : 0) < tO && QO() - gO < qO)
          },
          watchPlayback: yO => {
            const EO = OO.watchViewer((() => {
                wO ||= null !== gO && bO(), yO()
              })),
              kO = setTimeout(yO, qO + 1);
            return () => {
              clearTimeout(kO), EO()
            }
          },
          playbackFailure: () => {
            var OO, yO;
            const EO = VO();
            return null === EO ? "The replay closed before the video finished." : (null !== (OO = null === (yO = EO.view) || void 0 === yO ? void 0 : yO.xh) && void 0 !== OO ? OO : 0) >= tO ? null : wO ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => HO,
          closeViewer: () => {
            OO.requestViewer("close")
          },
          reopenViewer: () => {
            OO.requestViewer("open")
          },
          holdInput: uO.e
        }
      }(OO)))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);