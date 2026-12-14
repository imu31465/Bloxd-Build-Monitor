export const id = 91;
export const ids = [83, 91, 127];
export const modules = {
  38313: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      f: () => qY,
      j: () => VY,
      n: () => yY,
      q: () => BY
    });
    var lY = bY(105),
      HY = bY(2310);
    const vY = ".bloxdreplay",
      qY = "application/octet-stream";

    function BY() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${vY}`
    }

    function VY() {
      return !(0, lY.isMobileApp)()
    }

    function yY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BY();
      return (0, HY.b)(new Blob([YY], {
        type: qY
      }), QY), QY
    }
  },
  42007: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => ZY,
      h: () => fY
    });
    var lY = bY(739),
      HY = bY(29),
      vY = bY(12191);
    const qY = "replayFileKeptForReload",
      BY = "replayFileKeptForReloadAt",
      VY = "replayFileKeptForReloadTab",
      yY = 3e5,
      pY = 5e3;
    async function ZY(YY, QY) {
      const bY = Date.now(),
        vY = {
          at: bY,
          bytes: YY,
          source: QY
        },
        yY = await Promise.race([(async () => await HY.h.setItem(BY, bY) && HY.h.setItem(qY, vY))(), (0, lY.M)(pY).then((() => !1))]);
      yY || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const ZY = {
        at: bY,
        kp: yY
      };
      HY.m.setItem(VY, ZY)
    }
    async function fY() {
      var YY;
      const QY = HY.m.getItem(VY);
      null !== QY && HY.m.removeItem(VY);
      const bY = Date.now(),
        lY = await HY.h.getItem(BY),
        pY = null !== QY && bY - QY.at <= yY,
        ZY = null !== QY && lY === QY.at;
      let fY = null;
      if (null !== lY && (ZY || ("number" !== typeof lY || bY - lY > yY)) && (fY = pY && ZY && QY.kp ? await HY.h.getItem(qY) : null, await Promise.all([HY.h.removeItem(BY), HY.h.removeItem(qY)])), !pY) return null;
      if ((null === (YY = fY) || void 0 === YY ? void 0 : YY.at) !== QY.at) throw new Error(vY.e.replayNotKept.text);
      return {
        bytes: fY.bytes,
        source: fY.source
      }
    }
  },
  41999: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY,
      f: () => vY,
      j: () => HY
    });
    const lY = [9];

    function HY(YY) {
      return lY.includes(YY)
    }

    function vY(YY) {
      return null !== YY && YY >= 3 && YY < lY[0]
    }
  },
  12191: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      i: () => yY,
      k: () => pY,
      l: () => VY
    });
    var lY = bY(18);
    const HY = 1500,
      vY = 1e3,
      qY = {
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
      BY = new Set(Object.values(qY).filter((YY => "Error" === YY.type)).map((YY => YY.text)));

    function VY(YY) {
      return YY instanceof Error && BY.has(YY.message) ? YY.message : void 0
    }

    function yY(YY) {
      lY.n.Rp("hideBottomMessage", YY.text)
    }

    function pY(YY) {
      var QY;
      const bY = null !== (QY = YY.timeoutMs) && void 0 !== QY ? QY : "Error" === YY.type ? HY : vY;
      lY.n.Rp("showBottomMessage", {
        message: YY.text,
        timeoutLength: bY,
        type: YY.type
      })
    }
  },
  7544: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      Howl: () => HY.Howl,
      Howler: () => HY.Howler,
      howlerOutput: () => VY,
      howlerResumed: () => mY,
      musicOutput: () => GY,
      readyAudioContext: () => rY,
      resumeHowler: () => LY,
      whenAudioOutput: () => xY
    });
    var lY, HY = bY(7550),
      vY = bY(6080),
      qY = bY(6910);
    const BY = HY.Howler,
      VY = BY;

    function yY() {
      var YY, QY;
      if (BY.ctx || !BY.usingWebAudio || "undefined" === typeof AudioContext || !(0, qY.i)()) return;
      const bY = navigator.audioSession;
      let lY;
      "auto" === (null === bY || void 0 === bY ? void 0 : bY.type) && (bY.type = "ambient");
      try {
        lY = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const HY = lY.createGain();
      HY.gain.setValueAtTime(BY._muted ? 0 : null !== (YY = BY._volume) && void 0 !== YY ? YY : 1, lY.currentTime), HY.connect(lY.destination), BY.ctx = lY, BY.masterGain = HY, null === (QY = BY._setup) || void 0 === QY || QY.call(BY)
    }
    BY._mobileUnloaded = !0;
    const pY = BY.volume.bind(HY.Howler);
    BY.volume = function() {
      return yY(), pY(...arguments)
    };
    const ZY = BY.mute.bind(HY.Howler);
    BY.mute = YY => (yY(), ZY(YY));
    const fY = HY.Howl.prototype,
      CY = fY.init;
    fY.init = function(YY) {
      return yY(), CY.call(this, YY)
    };
    let oY = [];
    const FY = BY._setup;

    function xY(YY) {
      BY.ctx && BY.masterGain ? YY() : oY.push(YY)
    }

    function KY() {
      for (; BY._html5AudioPool.length < BY.html5PoolSize;) {
        const YY = new Audio;
        YY._unlocked = !0, BY._releaseHtml5Audio(YY)
      }
      for (const QY of BY._howls)
        if (!QY._webAudio)
          for (const bY of QY._getSoundIds()) {
            var YY;
            const lY = null === (YY = QY._soundById(bY)) || void 0 === YY ? void 0 : YY._node;
            lY && !lY._unlocked && (lY._unlocked = !0, lY.load())
          }
    }
    BY._setup = function() {
      if (null === FY || void 0 === FY || FY.call(this), BY.ctx && BY.masterGain && oY.length > 0) {
        const QY = oY;
        oY = [];
        for (const bY of QY) try {
          bY()
        } catch (YY) {
          console.error("Audio output waiter failed", YY)
        }
      }
    }, (0, qY.i)() && (BY._unlockAudio = () => {
      const YY = BY.ctx;
      if (BY._audioUnlocked || !YY) return;
      BY.autoUnlock = !1;
      const QY = YY.createBuffer(1, 1, 22050);
      BY._scratchBuffer = QY;
      const bY = new AbortController;
      let lY = "afterPaint";
      const HY = () => {
          var lY;
          if (BY._audioUnlocked) return;
          null === (lY = BY._autoResume) || void 0 === lY || lY.call(BY);
          const HY = YY.createBufferSource();
          HY.buffer = QY, HY.connect(YY.destination), HY.start(0), YY.resume().catch((() => {})), HY.onended = () => {
            HY.disconnect(0), BY._audioUnlocked = !0, bY.abort();
            for (const YY of BY._howls) YY._emit("unlock")
          }
        },
        VY = () => {
          KY(), HY()
        },
        yY = QY => {
          if (KY(), "inTap" === lY) {
            if ("running" === YY.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), HY()
          } else "afterPaint" === lY && (lY = "queued", (0, vY.e)(QY.timeStamp, (() => {
            lY = "inTap", HY()
          })))
        };
      for (const vY of ["touchstart", "touchend"]) document.addEventListener(vY, VY, {
        capture: !0,
        signal: bY.signal
      });
      for (const vY of qY.b) document.addEventListener(vY, yY, {
        capture: !0,
        signal: bY.signal
      })
    });
    let eY = 0;
    const DY = null === (lY = BY._autoSuspend) || void 0 === lY ? void 0 : lY.bind(HY.Howler);

    function GY() {
      rY();
      const {
        ctx: YY,
        masterGain: QY
      } = BY;
      return YY && QY ? {
        ctx: YY,
        destination: QY,
        holdAwake: YY => {
          var QY, bY;
          (eY += YY ? 1 : -1, YY) ? null === (QY = BY._autoResume) || void 0 === QY || QY.call(BY): null === (bY = BY._autoSuspend) || void 0 === bY || bY.call(BY)
        },
        sleep: () => {
          var QY;
          if (eY > 0 || "suspending" === BY.state || "running" !== YY.state) return;
          AY(), null === (QY = BY._autoSuspend) || void 0 === QY || QY.call(BY);
          const bY = BY._suspendTimer;
          if (null === bY || void 0 === bY) return;
          clearTimeout(bY), BY._suspendTimer = null, BY.state = "suspending";
          const lY = () => {
            var YY, QY;
            (BY.state = "suspended", BY._resumeAfterSuspend) && (delete BY._resumeAfterSuspend, null === (YY = BY._autoResume) || void 0 === YY || YY.call(BY), null === (QY = BY._autoSuspend) || void 0 === QY || QY.call(BY))
          };
          YY.suspend().then(lY, lY)
        },
        wake: LY
      } : null
    }

    function AY() {
      BY._suspendTimer && (clearTimeout(BY._suspendTimer), BY._suspendTimer = null)
    }

    function LY() {
      const YY = BY.ctx;
      if (YY && "running" !== YY.state) {
        if ("suspending" === BY.state) return BY._resumeAfterSuspend = !0, void YY.resume().catch((() => {}));
        AY(), YY.resume().then(PY, (() => {}))
      }
    }

    function mY() {
      "suspending" !== BY.state ? PY() : BY._resumeAfterSuspend = !0
    }

    function PY() {
      var YY;
      BY.state = "running";
      for (const QY of BY._howls) QY._emit("resume");
      null === (YY = BY._autoSuspend) || void 0 === YY || YY.call(BY)
    }

    function rY() {
      var YY;
      (BY.volume(), BY.ctx && BY.autoUnlock) && (null === (YY = BY._unlockAudio) || void 0 === YY || YY.call(BY))
    }
    DY && (BY._autoSuspend = () => eY > 0 ? HY.Howler : DY()), Promise.all([bY.e(241), bY.e(240)]).then((() => bY(12503))).catch((YY => {
      console.error("Button click sound failed to load", YY)
    }))
  },
  54395: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      e: () => HY
    });
    const lY = ["recording", "freecam", "keyframe"];

    function HY() {
      const YY = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(YY[1]) << 32n | BigInt(YY[0])
    }
  },
  65434: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      HOLD_TIMEOUT_MS: () => yY,
      ReplayViewer: () => ZY
    });
    var lY = bY(12191),
      HY = bY(42007),
      vY = bY(41999),
      qY = bY(6922),
      BY = bY(7455),
      VY = bY(54395);
    const yY = 1e4,
      pY = new Set(["Cf"]);
    class ZY {
      constructor(YY) {
        var QY;
        this.deps = YY, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (QY = YY.now) && void 0 !== QY ? QY : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== BY.qd.None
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
        return this.cropping ? lY.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(YY, QY) {
        var bY, vY, qY, VY;
        const {
          client: yY
        } = this.deps;
        if (!this.playback) {
          if (!yY.setPlayback(!0)) throw new Error(lY.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const pY = this.epoch;
        let ZY;
        try {
          var fY;
          ZY = await yY.open(YY, (() => (0, HY.e)(YY, QY)), null !== (fY = QY.followEntityId) && void 0 !== fY ? fY : null)
        } finally {
          this.loadingOpens--
        }
        if (pY !== this.epoch && "reloading" !== ZY) throw new Error(lY.e.coreStopped.text);
        if ("opening" !== ZY) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const YY = function(YY) {
            switch (YY) {
              case "reloading":
                return null;
              case "stopped":
              case BY.ed.ModuleTrap:
                return lY.e.coreStopped;
              case BY.ed.ModuleLoad:
                return lY.e.viewerLoadFailed;
              case BY.ed.TooLarge:
                return lY.e.cantOpen
            }
          }(ZY);
          if (null === YY) return;
          throw new Error(YY.text)
        }
        return this.rejectSave(new Error(lY.e.saveClosed.text)), this.fileName = null !== (bY = null !== (vY = QY.fileName) && void 0 !== vY ? vY : null === (qY = QY.fileHandle) || void 0 === qY ? void 0 : qY.name) && void 0 !== bY ? bY : null, this.fileHandle = null !== (VY = QY.fileHandle) && void 0 !== VY ? VY : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((YY, QY) => {
          this.pendingOpen = {
            resolve: YY,
            reject: QY
          }
        }))
      }
      play() {
        this.holds.has("Cf") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Cf")
      }
      seek(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bY = this.lastView;
        null !== bY && (QY || YY < bY.AZ) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(YY, QY)
      }
      setSpeed(YY) {
        this.deps.client.setSpeed(YY)
      }
      setCameraMode(YY) {
        this.deps.client.setCameraMode(YY)
      }
      cycleCameraMode() {
        const YY = this.lastView;
        null !== YY && YY.state !== BY.qd.None && this.setCameraMode(VY.b[(VY.b.indexOf(YY.cameraMode) + 1) % VY.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(YY) {
        this.edited(this.deps.client.setKeyframe(YY))
      }
      moveKeyframe(YY, QY) {
        this.edited(this.deps.client.moveKeyframe(YY, QY))
      }
      deleteKeyframes(YY, QY) {
        this.edited(this.deps.client.deleteKeyframes(YY, QY))
      }
      setMark(YY) {
        this.edited(this.deps.client.setMark(YY))
      }
      crop(YY, QY) {
        return !(QY <= YY) && (null !== this.pendingSave ? (this.deps.notify(lY.e.saveBusy), !1) : !!this.deps.client.crop(YY, QY) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(lY.e.saveBusy.text)) : new Promise(((YY, QY) => {
          const bY = {
            resolve: YY,
            reject: QY
          };
          this.pendingSave = bY, this.editsAtSave = this.edits, this.deps.client.save((0, VY.e)()).then((YY => {
            this.pendingSave === bY && this.saveStarted(YY)
          }), (YY => {
            this.pendingSave === bY && this.rejectSave(YY instanceof Error ? YY : new Error(String(YY)))
          }))
        }))
      }
      saveStarted(YY) {
        switch (YY) {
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
      markSaved(YY, QY) {
        var bY, lY;
        this.fileHandle = YY, this.fileName = null !== (bY = null !== (lY = null === YY || void 0 === YY ? void 0 : YY.name) && void 0 !== lY ? lY : QY) && void 0 !== bY ? bY : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(lY.e.coreStopped.text)), this.rejectSave(new Error(lY.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var YY, QY, bY;
        const lY = this.deps.client.view(),
          HY = lY !== this.lastView;
        this.lastView = lY, this.opening && null !== lY && lY.state !== BY.qd.None && lY.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, qY.c)()), this.cropAsked ? (this.cropAsked = !1, null !== lY && lY.state === BY.qd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== lY && lY.state !== BY.qd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const vY = 0 === this.settleFrames && 0 === (null !== (YY = null === (QY = (bY = this.deps).meshPending) || void 0 === QY ? void 0 : QY.call(bY)) && void 0 !== YY ? YY : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && vY && this.release("opening"), this.holds.has("seek") && vY && this.release("seek"), this.holds.has("crop") && !this.cropRunning && vY && this.release("crop");
        const VY = this.now();
        for (const [qY, BY] of this.holds) !pY.has(qY) && VY - BY >= yY && this.release(qY);
        this.saveRefused && !this.cropping && this.saveFailed(!1), HY && this.deps.onChange()
      }
      cropped() {
        (0, qY.c)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(YY) {
        switch (YY.reason) {
          case BY.ed.TooLarge:
            break;
          case BY.ed.Open:
          case BY.ed.NothingStaged: {
            this.opening = !1, this.release("opening");
            const QY = (0, vY.f)(YY.version) ? lY.e.replayTooOld : lY.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(QY), this.settleOpen(new Error(QY.text));
            break
          }
          case BY.ed.Crop:
            if (YY.code === BY.bd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(lY.e.cropFailed);
            break;
          case BY.ed.ModuleTrap:
          case BY.ed.ModuleLoad:
          case BY.ed.Port:
            this.moduleEnded(YY.reason === BY.ed.ModuleTrap ? lY.e.coreStopped : lY.e.cantOpen);
            break;
          case BY.ed.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${YY.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(YY) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(YY), this.settleOpen(new Error(YY.text))
      }
      saveDone(YY) {
        const QY = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === QY || void 0 === QY || QY.resolve(YY)
      }
      saveFailed(YY) {
        this.rejectSave(new Error(YY ? lY.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(YY) {
        YY && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(lY.e.cropBusy.text)) : this.deps.notify(lY.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(YY) {
        const QY = this.pendingOpen;
        this.pendingOpen = null, null === YY ? null === QY || void 0 === QY || QY.resolve() : null === QY || void 0 === QY || QY.reject(YY)
      }
      rejectSave(YY) {
        const QY = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === QY || void 0 === QY || QY.reject(YY)
      }
      hold(YY) {
        const QY = 0 === this.holds.size;
        this.holds.set(YY, this.now()), QY && this.deps.setHoldDraws(!0)
      }
      release(YY) {
        this.holds.delete(YY) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65426: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      MESH_TAIL_MS: () => UY,
      PLAY_START_TIMEOUT_MS: () => tY,
      startWasmReplayVideoExport: () => IY
    });
    var lY = bY(2310),
      HY = bY(1776),
      vY = bY(64),
      qY = bY(1391),
      BY = bY.n(qY),
      VY = bY(1900),
      yY = bY(1621),
      pY = bY(105);
    const ZY = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      fY = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function CY(YY) {
      return "webm" === YY ? ZY : fY
    }

    function oY(YY) {
      for (const QY of YY)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(QY)) return QY;
      return null
    }

    function FY(YY) {
      return null !== oY(CY(YY))
    }
    var xY = bY(1587),
      KY = bY(1418);
    const eY = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function DY() {
      return FY("webm") ? "webm" : FY("mp4") ? "mp4" : "webm"
    }

    function GY(YY) {
      let {
        cards: QY
      } = YY;
      return (0, KY.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: QY.map((YY => (0, KY.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, KY.jsx)(xY.c, {
            level: 2,
            className: BY()("ReplayVideoExportOptionCard", {
              Selected: YY.selected,
              Disabled: YY.disabled
            }),
            onClick: () => {
              YY.disabled || YY.onSelect()
            },
            children: (0, KY.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, KY.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: YY.label
              }), (0, KY.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: YY.description
              })]
            })
          }), YY.disabled && YY.disabledReason && (0, KY.jsx)(xY.c, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: YY.disabledReason
          })]
        }, YY.id)))
      })
    }
    const AY = (0, vY.memo)((function(YY) {
      let {
        hasPlaybackMark: QY,
        canIncludeUi: bY,
        includeUiDisabledReason: lY,
        selectionRef: HY,
        closePopup: qY
      } = YY;
      const BY = FY("webm") || FY("mp4"),
        [ZY, fY] = (0, vY.useState)(DY),
        [CY, oY] = (0, vY.useState)(bY),
        xY = BY && FY(ZY);
      if (!BY) {
        const YY = (0, pY.isMobile)() ? "screen recording" : "OBS";
        return (0, KY.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, KY.jsx)(yY.e, {
            children: "Can't export video"
          }), (0, KY.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${YY}.`
          }), (0, KY.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, KY.jsx)(VY.R, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                HY.options = null, qY()
              },
              children: "Close"
            })
          })]
        })
      }
      const AY = QY ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        LY = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !CY,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            oY(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: CY,
          disabled: !bY,
          disabledReason: lY,
          onSelect: () => {
            oY(!0)
          }
        }],
        mY = eY.map((YY => {
          const QY = FY(YY.id);
          return {
            id: YY.id,
            label: YY.label,
            description: YY.description,
            selected: ZY === YY.id,
            disabled: !QY,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              fY(YY.id)
            }
          }
        }));
      return (0, KY.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, KY.jsx)(yY.e, {
          children: "Export video?"
        }), (0, KY.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: AY
        }), (0, KY.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, KY.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, KY.jsx)(GY, {
            cards: LY
          })]
        }), (0, KY.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, KY.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, KY.jsx)(GY, {
            cards: mY
          })]
        }), (0, KY.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, KY.jsx)(VY.n, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !xY,
            onClick: () => {
              HY.options = {
                format: ZY,
                includeUi: bY && CY
              }, qY()
            },
            children: "Export"
          }), (0, KY.jsx)(VY.R, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              HY.options = null, qY()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var LY = bY(38313),
      mY = bY(12191),
      PY = bY(7544),
      rY = bY(6928),
      jY = bY(6922);
    let cY = null;

    function hY() {
      return function() {
        const YY = (0, jY.b)();
        for (const {
            group: QY,
            dataAttr: bY
          }
          of rY.i)
          if (bY && YY[QY]) return !0;
        return !1
      }() ? function() {
        var YY;
        return "function" === typeof(null === (YY = navigator.mediaDevices) || void 0 === YY ? void 0 : YY.getDisplayMedia)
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
    async function wY(YY, QY, bY) {
      return YY ? async function() {
        const YY = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const QY of YY.getAudioTracks()) QY.stop(), YY.removeTrack(QY);
        return YY
      }(): QY().captureStream(Math.max(1, Math.round(bY)))
    }
    var dY = bY(43268);
    let gY = !1;

    function zY(YY) {
      YY.holdInput(!1), (0, dY.e)(!1)
    }
    async function iY(YY) {
      var QY, bY;
      if ((0, dY.b)() || gY) return;
      const vY = YY();
      if (!vY) return;
      if (!(0, LY.j)()) return void HY.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: mY.e.appCantSave.text,
        confirmText: "OK"
      });
      gY = !0;
      let qY = null;
      const BY = vY.playbackMarkInTick,
        {
          canIncludeUi: VY,
          includeUiDisabledReason: yY
        } = hY();
      try {
        qY = await async function(YY) {
          let {
            hasPlaybackMark: QY,
            canIncludeUi: bY,
            includeUiDisabledReason: lY
          } = YY;
          const vY = {
              options: null
            },
            qY = HY.NotificationProvider.showCustomPopup({
              body: YY => (0, KY.jsx)(AY, {
                hasPlaybackMark: QY,
                canIncludeUi: bY,
                includeUiDisabledReason: lY,
                selectionRef: vY,
                closePopup: YY
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await qY.getResult() ? null : vY.options
        }({
          hasPlaybackMark: null !== BY,
          canIncludeUi: VY,
          includeUiDisabledReason: yY
        })
      } finally {
        gY = !1
      }
      if (!qY) return;
      const pY = null !== (QY = null === (bY = vY.startFailure) || void 0 === bY ? void 0 : bY.call(vY)) && void 0 !== QY ? QY : null;
      if (null !== pY) return void HY.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: pY
      });
      if (! function(YY) {
          return !(0, dY.b)() && ((0, dY.e)(!0), YY.holdInput(!0), !0)
        }(vY)) return;
      let ZY = null;
      try {
        ZY = await wY(qY.includeUi, (() => vY.canvas()), vY.Yf)
      } catch (jY) {
        return console.error("Failed to create video stream for export", jY), zY(vY), void HY.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: jY instanceof Error ? jY.message : "Could not start capture."
        })
      }
      let fY = null;
      const FY = [];
      let xY = null,
        eY = null;
      try {
        var DY, GY, rY;
        fY = vY.playbackSpeed(), vY.closeViewer(), vY.setPlaybackSpeed(1), vY.pause(), vY.seekToTick(null !== BY && void 0 !== BY ? BY : 0);
        const YY = await async function() {
          const YY = PY.Howler.masterGain;
          if (!PY.Howler.ctx || !YY) return null;
          await PY.Howler.ctx.resume();
          const QY = PY.Howler.ctx.createMediaStreamDestination();
          YY.connect(QY), cY = QY;
          const [bY] = QY.stream.getAudioTracks();
          return null !== bY && void 0 !== bY ? bY : null
        }();
        eY = new MediaStream;
        for (const lY of ZY.getVideoTracks()) eY.addTrack(lY);
        YY && eY.addTrack(YY);
        const QY = function(YY) {
          const QY = oY(CY(YY));
          if (!QY) throw new Error(`No MediaRecorder mime type available for ${YY}`);
          return QY
        }(qY.format);
        xY = new MediaRecorder(eY, {
          mimeType: QY,
          videoBitsPerSecond: 8e6
        }), xY.ondataavailable = YY => {
          YY.data.size > 0 && FY.push(YY.data)
        };
        const bY = new Promise((YY => {
          xY.onstop = () => {
            YY()
          }
        }));
        await (null === (DY = vY.seekSettled) || void 0 === DY ? void 0 : DY.call(vY));
        const [VY] = ZY.getVideoTracks();
        xY.start(250), vY.play();
        const yY = await
        function(YY, QY, bY) {
          return new Promise((lY => {
            let HY = !1;
            const vY = YY => {
                HY || (HY = !0, BY(), QY.removeEventListener("ended", qY), lY(YY))
              },
              qY = () => {
                vY("captureLost")
              },
              BY = YY.watchPlayback((() => {
                YY.isPlaying() || vY("completed")
              }));
            QY.addEventListener("ended", qY), bY.onerror = () => {
              vY("recorderError")
            }, "ended" !== QY.readyState ? YY.isPlaying() || vY("completed") : vY("captureLost")
          }))
        }(vY, VY, xY);
        if (vY.pause(), "inactive" !== xY.state && xY.stop(), await bY, "captureLost" === yY) return void HY.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === yY) return void HY.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const pY = null !== (GY = null === (rY = vY.playbackFailure) || void 0 === rY ? void 0 : rY.call(vY)) && void 0 !== GY ? GY : null;
        if (null !== pY) return void HY.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${pY} Nothing was saved.`
        });
        const KY = new Blob(FY, {
          type: QY
        });
        KY.size > 0 ? (0, lY.b)(KY, function(YY, QY) {
          const bY = function(YY) {
            return "mp4" === YY ? "mp4" : "webm"
          }(QY);
          if (YY) return `${YY.replace(/\.bloxdreplay$/i,"")}.${bY}`;
          return `bloxd-replay-${Date.now()}.${bY}`
        }(vY.fileName(), qY.format)) : HY.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (jY) {
        console.error("Replay video export failed", jY), HY.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: jY instanceof Error ? jY.message : "Something went wrong while exporting."
        })
      } finally {
        if (xY && "inactive" !== xY.state) try {
          xY.stop()
        } catch (jY) {
          console.error("Failed to stop MediaRecorder", jY)
        }! function() {
          const YY = PY.Howler.masterGain;
          if (cY && YY) {
            try {
              YY.disconnect(cY)
            } catch (jY) {
              console.error("Failed to disconnect Howler export tee", jY)
            }
            cY = null
          } else cY = null
        }();
        for (const YY of ZY.getTracks()) YY.stop();
        if (eY)
          for (const YY of eY.getTracks()) YY.stop();
        null !== fY && vY.setPlaybackSpeed(fY), vY.pause(), zY(vY), vY.reopenViewer()
      }
    }
    var uY = bY(65434),
      OY = bY(7455),
      WY = bY(4139);
    const tY = uY.HOLD_TIMEOUT_MS + 5e3,
      EY = 50,
      UY = 200;

    function NY(YY) {
      var QY;
      return (null === (QY = YY.view) || void 0 === QY ? void 0 : QY.state) === OY.qd.Cropping || YY.held.includes("crop")
    }

    function IY(YY) {
      return iY((() => function(YY) {
        var QY, bY, lY, HY, vY, qY;
        const BY = YY.viewer(),
          VY = null !== (QY = null === BY || void 0 === BY ? void 0 : BY.view) && void 0 !== QY ? QY : null,
          yY = YY.canvas();
        if (!BY || !VY || VY.state === OY.qd.None || 0 === VY.totalTicks || !yY || NY(BY)) return null;
        const pY = null !== (bY = YY.now) && void 0 !== bY ? bY : () => performance.now(),
          ZY = BY.id,
          fY = () => {
            const QY = YY.viewer();
            return QY === BY && QY.id === ZY && QY.isOpen ? QY : null
          },
          CY = Math.min(null !== (lY = null === (HY = VY.mark) || void 0 === HY ? void 0 : HY.outTick) && void 0 !== lY ? lY : 1 / 0, VY.totalTicks - 1);
        let oY = null,
          FY = !1;
        const xY = () => {
          var YY, QY;
          return (null === (YY = fY()) || void 0 === YY || null === (QY = YY.view) || void 0 === QY ? void 0 : QY.state) === OY.qd.Playing
        };
        return {
          Yf: OY.Id,
          playbackMarkInTick: null !== (vY = null === (qY = VY.mark) || void 0 === qY ? void 0 : qY.inTick) && void 0 !== vY ? vY : null,
          startFailure: () => {
            const YY = fY();
            return null === YY ? "Another replay opened. Export it again from there." : NY(YY) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var YY, QY;
            return null !== (YY = null === (QY = fY()) || void 0 === QY ? void 0 : QY.fileName) && void 0 !== YY ? YY : null
          },
          playbackSpeed: () => {
            var YY, QY, bY;
            return null !== (YY = null === (QY = fY()) || void 0 === QY || null === (bY = QY.view) || void 0 === bY ? void 0 : bY.speed) && void 0 !== YY ? YY : 1
          },
          setPlaybackSpeed: YY => {
            var QY;
            null === (QY = fY()) || void 0 === QY || QY.setSpeed(YY)
          },
          play: () => {
            var YY;
            FY = !1, oY = pY(), null === (YY = fY()) || void 0 === YY || YY.play()
          },
          pause: () => {
            var YY;
            null === (YY = fY()) || void 0 === YY || YY.pause()
          },
          seekToTick: YY => {
            var QY;
            null === (QY = fY()) || void 0 === QY || QY.seek(YY, !0)
          },
          seekSettled: () => new Promise((YY => {
            const QY = setInterval((() => {
              const bY = fY();
              null === bY ? (clearInterval(QY), YY()) : bY.held.includes("seek") || (clearInterval(QY), setTimeout(YY, UY))
            }), EY)
          })),
          isPlaying: () => {
            var YY, QY, bY;
            return null !== oY && null !== fY() && (!!xY() || !FY && (null !== (YY = null === (QY = fY()) || void 0 === QY || null === (bY = QY.view) || void 0 === bY ? void 0 : bY.AZ) && void 0 !== YY ? YY : 0) < CY && pY() - oY < tY)
          },
          watchPlayback: QY => {
            const bY = YY.watchViewer((() => {
                FY ||= null !== oY && xY(), QY()
              })),
              lY = setTimeout(QY, tY + 1);
            return () => {
              clearTimeout(lY), bY()
            }
          },
          playbackFailure: () => {
            var YY, QY;
            const bY = fY();
            return null === bY ? "The replay closed before the video finished." : (null !== (YY = null === (QY = bY.view) || void 0 === QY ? void 0 : QY.AZ) && void 0 !== YY ? YY : 0) >= CY ? null : FY ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => yY,
          closeViewer: () => {
            YY.requestViewer("close")
          },
          reopenViewer: () => {
            YY.requestViewer("open")
          },
          holdInput: WY.h
        }
      }(YY)))
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);